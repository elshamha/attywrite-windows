const CACHE_NAME = 'attywrite-v1.0.0';
const OFFLINE_URL = '/writer/mobile-editor/';

// Resources to cache for offline functionality
const STATIC_RESOURCES = [
  '/writer/mobile-editor/',
  '/static/pwa/manifest.json',
  // Add other critical resources here
];

// Dynamic cache patterns
const API_CACHE = 'attywrite-api-v1';
const DOCUMENT_CACHE = 'attywrite-docs-v1';

self.addEventListener('install', event => {
  console.log('ServiceWorker installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caching static resources');
        return cache.addAll(STATIC_RESOURCES);
      })
      .then(() => {
        // Skip waiting to activate immediately
        return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', event => {
  console.log('ServiceWorker activating...');
  
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(cacheName => {
            // Delete old caches
            return cacheName.startsWith('attywrite-') && cacheName !== CACHE_NAME;
          })
          .map(cacheName => {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          })
      );
    }).then(() => {
      // Claim all clients immediately
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Handle different types of requests
  if (request.method === 'GET') {
    // API requests - cache with network-first strategy
    if (url.pathname.startsWith('/writer/api/')) {
      event.respondWith(networkFirstStrategy(request, API_CACHE));
      return;
    }
    
    // Document requests - cache with cache-first strategy
    if (url.pathname.includes('/documents/') || url.pathname.includes('/mobile-editor/')) {
      event.respondWith(cacheFirstStrategy(request, DOCUMENT_CACHE));
      return;
    }
    
    // Static resources - cache-first strategy
    if (url.pathname.startsWith('/static/') || STATIC_RESOURCES.includes(url.pathname)) {
      event.respondWith(cacheFirstStrategy(request, CACHE_NAME));
      return;
    }
  }
  
  // POST requests (saves) - network-only with offline queue
  if (request.method === 'POST' && url.pathname.includes('/api/documents/')) {
    event.respondWith(handleDocumentSave(request));
    return;
  }
  
  // Default: network-first for everything else
  event.respondWith(networkFirstStrategy(request, CACHE_NAME));
});

// Network-first strategy (good for API calls and dynamic content)
async function networkFirstStrategy(request, cacheName) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok && request.method === 'GET') {
      const cache = await caches.open(cacheName);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Network failed, trying cache...', error);
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // If no cache and we're offline, return offline page for navigation requests
    if (request.mode === 'navigate') {
      const offlineResponse = await caches.match(OFFLINE_URL);
      if (offlineResponse) {
        return offlineResponse;
      }
    }
    
    throw error;
  }
}

// Cache-first strategy (good for static resources)
async function cacheFirstStrategy(request, cacheName) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    // Update cache in background
    fetch(request).then(networkResponse => {
      if (networkResponse.ok) {
        caches.open(cacheName).then(cache => {
          cache.put(request, networkResponse);
        });
      }
    }).catch(() => {
      // Network failed, but we have cache
    });
    
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Both cache and network failed:', error);
    throw error;
  }
}

// Handle document saves with offline queue
async function handleDocumentSave(request) {
  try {
    const response = await fetch(request);
    return response;
  } catch (error) {
    // Store request for later when online
    const requestData = await request.clone().text();
    await storeOfflineRequest(request.url, request.method, requestData);
    
    // Return a synthetic response indicating offline save
    return new Response(JSON.stringify({
      success: false,
      offline: true,
      message: 'Saved offline. Will sync when reconnected.'
    }), {
      status: 202,
      statusText: 'Accepted (Offline)',
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Store offline requests in IndexedDB
async function storeOfflineRequest(url, method, data) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('AttyWriteOffline', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(['requests'], 'readwrite');
      const store = transaction.objectStore('requests');
      
      store.add({
        url,
        method,
        data,
        timestamp: Date.now()
      });
      
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    };
    
    request.onupgradeneeded = event => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('requests')) {
        const store = db.createObjectStore('requests', { keyPath: 'id', autoIncrement: true });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };
  });
}

// Background sync for offline requests
self.addEventListener('sync', event => {
  if (event.tag === 'document-sync') {
    event.waitUntil(syncOfflineRequests());
  }
});

async function syncOfflineRequests() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('AttyWriteOffline', 1);
    
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(['requests'], 'readwrite');
      const store = transaction.objectStore('requests');
      
      store.getAll().onsuccess = event => {
        const requests = event.target.result;
        
        Promise.all(requests.map(async req => {
          try {
            const response = await fetch(req.url, {
              method: req.method,
              body: req.data,
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });
            
            if (response.ok) {
              // Delete from offline storage
              store.delete(req.id);
              return true;
            }
            return false;
          } catch (error) {
            return false;
          }
        })).then(() => {
          resolve();
        });
      };
    };
    
    request.onerror = () => reject(request.error);
  });
}

// Push notifications for writing reminders
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Time to continue writing!',
    icon: '/static/pwa/icon-192x192.png',
    badge: '/static/pwa/icon-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      url: '/writer/mobile-editor/'
    },
    actions: [
      {
        action: 'write',
        title: 'Start Writing',
        icon: '/static/pwa/action-write.png'
      },
      {
        action: 'dismiss',
        title: 'Later',
        icon: '/static/pwa/action-dismiss.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('AttyWrite Writing Reminder', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  if (event.action === 'write') {
    event.waitUntil(
      clients.openWindow('/writer/mobile-editor/')
    );
  }
});

// Periodic background sync for document backup
self.addEventListener('periodicsync', event => {
  if (event.tag === 'document-backup') {
    event.waitUntil(performDocumentBackup());
  }
});

async function performDocumentBackup() {
  // Implement document backup logic here
  console.log('Performing background document backup...');
}