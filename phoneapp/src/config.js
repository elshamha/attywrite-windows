// API Configuration for phone app
const API_CONFIG = {
  baseURL: 'http://127.0.0.1:8000',
  endpoints: {
    // Authentication
    token: '/api/token/',
    register: '/api/register/',
    csrf: '/api/csrf/',
    
    // General
    endpoint: '/api/endpoint/',
    users: '/api/api/users/',
    
    // Data endpoints
    projects: '/api/api/projects/',
    documents: '/api/api/documents/',
    chapters: '/api/chapters/',
    stats: '/api/stats/',
    reminders: '/api/reminders/',
    importeddocuments: '/api/importeddocuments/',
    
    // File uploads
    uploadFile: '/api/upload-file/',
    
    // Export
    exportEpub: '/api/api/documents/{id}/export_epub/',
    
    // Comments
    comments: '/api/chapters/{chapterId}/comments/',
  }
};

// Helper function to build full URL
export const getApiUrl = (endpoint, params = {}) => {
  let url = API_CONFIG.baseURL + API_CONFIG.endpoints[endpoint];
  
  // Replace parameters in URL
  Object.keys(params).forEach(key => {
    url = url.replace(`{${key}}`, params[key]);
  });
  
  return url;
};

// Helper function to get headers with auth token
export const getAuthHeaders = (token) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

export default API_CONFIG;