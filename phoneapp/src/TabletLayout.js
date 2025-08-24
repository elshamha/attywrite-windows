import React, { useState, useEffect } from 'react';
import BookLibrary from './BookLibrary';
import BookReader from './BookReader';
import './TabletLayout.css';

function TabletLayout({ token, userInfo, handleLogout }) {
  const [activeSection, setActiveSection] = useState('library');
  const [selectedBook, setSelectedBook] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="tablet-container">
      {/* Kindle Fire Header */}
      <div className="kindle-header">
        <div className="header-left">
          <div className="kindle-logo">
            <span className="kindle-icon">📚</span>
            <span className="kindle-title">Writer's Dream Reader</span>
          </div>
        </div>
        
        <div className="header-center">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search books, authors, or content..."
              className="kindle-search"
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>
        
        <div className="header-right">
          <div className="user-section">
            <span className="welcome-text">Welcome, {userInfo.username || 'Reader'}</span>
            <button className="settings-btn" title="Settings">⚙️</button>
            <button className="logout-btn" onClick={handleLogout} title="Sign Out">↪️</button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="tablet-main">
        {/* Left Sidebar */}
        <div className={`kindle-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
          
          {sidebarOpen && (
            <div className="sidebar-content">
              <nav className="kindle-nav">
                <div className="nav-section">
                  <h3>Library</h3>
                  <button 
                    className={`nav-item ${activeSection === 'library' ? 'active' : ''}`}
                    onClick={() => setActiveSection('library')}
                  >
                    📚 All Books
                  </button>
                  <button 
                    className={`nav-item ${activeSection === 'reading' ? 'active' : ''}`}
                    onClick={() => setActiveSection('reading')}
                  >
                    📖 Currently Reading
                  </button>
                  <button 
                    className={`nav-item ${activeSection === 'favorites' ? 'active' : ''}`}
                    onClick={() => setActiveSection('favorites')}
                  >
                    ❤️ Favorites
                  </button>
                  <button 
                    className={`nav-item ${activeSection === 'recent' ? 'active' : ''}`}
                    onClick={() => setActiveSection('recent')}
                  >
                    🕐 Recent
                  </button>
                </div>
                
                <div className="nav-section">
                  <h3>Writing Tools</h3>
                  <button 
                    className={`nav-item ${activeSection === 'projects' ? 'active' : ''}`}
                    onClick={() => setActiveSection('projects')}
                  >
                    ✍️ My Projects
                  </button>
                  <button 
                    className={`nav-item ${activeSection === 'documents' ? 'active' : ''}`}
                    onClick={() => setActiveSection('documents')}
                  >
                    📄 Documents
                  </button>
                  <button 
                    className={`nav-item ${activeSection === 'notes' ? 'active' : ''}`}
                    onClick={() => setActiveSection('notes')}
                  >
                    📝 Notes
                  </button>
                </div>

                <div className="nav-section">
                  <h3>Settings</h3>
                  <button 
                    className={`nav-item ${activeSection === 'settings' ? 'active' : ''}`}
                    onClick={() => setActiveSection('settings')}
                  >
                    ⚙️ Preferences
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="tablet-content">
          {selectedBook ? (
            <BookReader 
              book={selectedBook} 
              onClose={() => setSelectedBook(null)}
            />
          ) : (
            <div className="content-area">
              {activeSection === 'library' && (
                <div className="library-section">
                  <div className="section-header">
                    <h2>📚 Your Library</h2>
                    <div className="view-controls">
                      <button className="view-btn active">Grid</button>
                      <button className="view-btn">List</button>
                    </div>
                  </div>
                  <BookLibrary 
                    token={token} 
                    onBookSelect={setSelectedBook}
                    tabletView={true}
                  />
                </div>
              )}

              {activeSection === 'reading' && (
                <div className="reading-section">
                  <h2>📖 Currently Reading</h2>
                  <div className="reading-progress">
                    <div className="progress-card">
                      <div className="book-cover">🌊</div>
                      <div className="progress-info">
                        <h3>Ocean's Whisper</h3>
                        <p>by Sarah Ocean</p>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{width: '67%'}}></div>
                        </div>
                        <span className="progress-text">67% Complete</span>
                      </div>
                      <button 
                        className="continue-btn"
                        onClick={() => setSelectedBook({
                          title: "Ocean's Whisper",
                          author: "Sarah Ocean", 
                          content: "Chapter 12: The deep sea calls...",
                          progress: 67
                        })}
                      >
                        Continue Reading
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'favorites' && (
                <div className="favorites-section">
                  <h2>❤️ Your Favorites</h2>
                  <div className="favorites-grid">
                    {/* Favorite books grid */}
                    <div className="book-card favorite">
                      <div className="book-cover">📚</div>
                      <h3>The Great Adventure</h3>
                      <p>Jane Smith</p>
                      <div className="rating">⭐⭐⭐⭐⭐</div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'projects' && (
                <div className="projects-section">
                  <h2>✍️ Writing Projects</h2>
                  <div className="projects-grid">
                    <div className="project-card">
                      <div className="project-icon">📖</div>
                      <h3>My Novel</h3>
                      <p>Chapter 5 of 20</p>
                      <div className="project-stats">
                        <span>15,000 words</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="kindle-footer">
        <div className="status-left">
          <span className="time-display">{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
        <div className="status-center">
          <div className="page-info">
            {selectedBook && <span>Page 124 of 350</span>}
          </div>
        </div>
        <div className="status-right">
          <div className="battery-indicator">
            <span className="battery-icon">🔋</span>
            <span>85%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TabletLayout;