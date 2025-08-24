import React, { useState, useEffect } from 'react';
import './BookLibrary.css';

function BookLibrary({ token }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [readingProgress, setReadingProgress] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, reading, completed, favorites

  useEffect(() => {
    fetchUserBooks();
    loadReadingProgress();
  }, [token]);

  const fetchUserBooks = async () => {
    setLoading(true);
    try {
      // Try to fetch from API
      const response = await fetch('http://127.0.0.1:8081/api/api/books/', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setBooks(data.results || data);
      } else {
        // Fallback to demo books
        setBooks(getDemoBooks());
      }
    } catch (error) {
      // Demo mode books
      setBooks(getDemoBooks());
    } finally {
      setLoading(false);
    }
  };

  const getDemoBooks = () => [
    {
      id: 1,
      title: "The Great Adventure",
      author: "Jane Smith",
      genre: "Adventure",
      description: "An epic journey through unknown lands filled with mystery and wonder.",
      cover: "📚",
      pages: 350,
      status: "reading",
      isFavorite: true,
      createdDate: "2024-01-15",
      lastRead: "2024-08-20"
    },
    {
      id: 2,
      title: "Digital Dreams",
      author: "John Doe",
      genre: "Sci-Fi",
      description: "A tale of artificial intelligence and human consciousness.",
      cover: "🤖",
      pages: 280,
      status: "completed",
      isFavorite: false,
      createdDate: "2024-02-10",
      lastRead: "2024-07-15"
    },
    {
      id: 3,
      title: "Ocean's Whisper",
      author: "Sarah Ocean",
      genre: "Fantasy",
      description: "Mysterious voices from the deep sea call out to those who dare to listen.",
      cover: "🌊",
      pages: 420,
      status: "reading",
      isFavorite: true,
      createdDate: "2024-03-05",
      lastRead: "2024-08-22"
    },
    {
      id: 4,
      title: "Mountain Peaks",
      author: "Mike Highland",
      genre: "Adventure",
      description: "Scaling the highest mountains while discovering inner strength.",
      cover: "⛰️",
      pages: 310,
      status: "wishlist",
      isFavorite: false,
      createdDate: "2024-04-20",
      lastRead: null
    },
    {
      id: 5,
      title: "Starlight Chronicles",
      author: "Luna Star",
      genre: "Fantasy",
      description: "Magic flows through ancient realms where stars hold the key to destiny.",
      cover: "✨",
      pages: 480,
      status: "completed",
      isFavorite: true,
      createdDate: "2024-05-12",
      lastRead: "2024-06-30"
    }
  ];

  const loadReadingProgress = () => {
    const saved = localStorage.getItem('readingProgress');
    if (saved) {
      setReadingProgress(JSON.parse(saved));
    }
  };

  const saveReadingProgress = (bookId, progress) => {
    const newProgress = { ...readingProgress, [bookId]: progress };
    setReadingProgress(newProgress);
    localStorage.setItem('readingProgress', JSON.stringify(newProgress));
  };

  const toggleFavorite = (bookId) => {
    setBooks(books.map(book => 
      book.id === bookId 
        ? { ...book, isFavorite: !book.isFavorite }
        : book
    ));
  };

  const updateBookStatus = (bookId, status) => {
    setBooks(books.map(book => 
      book.id === bookId 
        ? { ...book, status, lastRead: new Date().toISOString().split('T')[0] }
        : book
    ));
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.genre.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'all' || 
                         (filter === 'favorites' && book.isFavorite) ||
                         book.status === filter;
    
    return matchesSearch && matchesFilter;
  });

  const getProgressPercentage = (bookId) => {
    return readingProgress[bookId] || 0;
  };

  if (loading) {
    return (
      <div className="library-loading">
        <div className="loading-orb"></div>
        <p>Loading your library...</p>
      </div>
    );
  }

  return (
    <div className="book-library">
      {/* Library Header */}
      <div className="library-header">
        <h2 className="library-title">📖 Your Library</h2>
        <div className="library-stats">
          <div className="stat-item">
            <span className="stat-number">{books.length}</span>
            <span className="stat-label">Books</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{books.filter(b => b.status === 'reading').length}</span>
            <span className="stat-label">Reading</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{books.filter(b => b.isFavorite).length}</span>
            <span className="stat-label">Favorites</span>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="library-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search books, authors, genres..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <div className="search-icon">🔍</div>
        </div>
        
        <div className="filter-tabs">
          {[
            { key: 'all', label: 'All', icon: '📚' },
            { key: 'reading', label: 'Reading', icon: '📖' },
            { key: 'completed', label: 'Done', icon: '✅' },
            { key: 'favorites', label: 'Favorites', icon: '❤️' }
          ].map(tab => (
            <button
              key={tab.key}
              className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
              onClick={() => setFilter(tab.key)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      <div className="books-grid">
        {filteredBooks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h3>No books found</h3>
            <p>Try adjusting your search or filter settings</p>
          </div>
        ) : (
          filteredBooks.map(book => (
            <div key={book.id} className="book-card" onClick={() => setSelectedBook(book)}>
              <div className="book-cover">
                <div className="cover-icon">{book.cover}</div>
                {book.isFavorite && <div className="favorite-badge">❤️</div>}
                <div className="status-badge">{getStatusIcon(book.status)}</div>
              </div>
              
              <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <div className="book-meta">
                  <span className="book-genre">{book.genre}</span>
                  <span className="book-pages">{book.pages}p</span>
                </div>
                
                {book.status === 'reading' && (
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${getProgressPercentage(book.id)}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{getProgressPercentage(book.id)}%</span>
                  </div>
                )}
              </div>
              
              <div className="book-actions">
                <button
                  className="action-btn favorite-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(book.id);
                  }}
                >
                  {book.isFavorite ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Book Detail Modal */}
      {selectedBook && (
        <div className="book-modal" onClick={() => setSelectedBook(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="book-cover-large">
                <div className="cover-icon-large">{selectedBook.cover}</div>
              </div>
              <div className="book-details">
                <h2>{selectedBook.title}</h2>
                <p className="author">by {selectedBook.author}</p>
                <div className="book-meta-large">
                  <span className="genre">{selectedBook.genre}</span>
                  <span className="pages">{selectedBook.pages} pages</span>
                </div>
              </div>
              <button 
                className="close-btn" 
                onClick={() => setSelectedBook(null)}
              >
                ✕
              </button>
            </div>
            
            <div className="modal-body">
              <p className="book-description">{selectedBook.description}</p>
              
              <div className="reading-controls">
                <div className="status-controls">
                  <label>Status:</label>
                  <div className="status-buttons">
                    {['wishlist', 'reading', 'completed'].map(status => (
                      <button
                        key={status}
                        className={`status-btn ${selectedBook.status === status ? 'active' : ''}`}
                        onClick={() => updateBookStatus(selectedBook.id, status)}
                      >
                        {getStatusIcon(status)} {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                
                {selectedBook.status === 'reading' && (
                  <div className="progress-controls">
                    <label>Reading Progress:</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={getProgressPercentage(selectedBook.id)}
                      onChange={(e) => saveReadingProgress(selectedBook.id, parseInt(e.target.value))}
                      className="progress-slider"
                    />
                    <span className="progress-percentage">{getProgressPercentage(selectedBook.id)}%</span>
                  </div>
                )}
              </div>
              
              <div className="book-actions-modal">
                <button 
                  className="action-button primary"
                  onClick={() => {
                    // Open book reader (can be implemented later)
                    alert('Book reader will open here!');
                  }}
                >
                  📖 Start Reading
                </button>
                <button 
                  className="action-button secondary"
                  onClick={() => toggleFavorite(selectedBook.id)}
                >
                  {selectedBook.isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getStatusIcon(status) {
  switch (status) {
    case 'reading': return '📖';
    case 'completed': return '✅';
    case 'wishlist': return '🔖';
    default: return '📚';
  }
}

export default BookLibrary;