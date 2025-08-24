import React, { useState, useEffect } from 'react';
import './BookReader.css';

function BookReader({ book, onClose }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [fontSize, setFontSize] = useState(16);
  const [brightness, setBrightness] = useState(100);
  const [showSettings, setShowSettings] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  
  // Sample book content - in real app this would come from the book data
  const bookContent = {
    "Ocean's Whisper": {
      pages: [
        {
          pageNumber: 1,
          title: "Chapter 1: The Deep Call",
          content: `The ocean stretched endlessly before Maya, its surface shimmering like liquid silver under the full moon. She had always felt drawn to the water, but tonight something was different. Tonight, she could hear them.

Whispers.

Not the ordinary sounds of waves against the shore, but actual voices calling her name. The salt air carried ancient secrets, stories older than memory itself.

"Maya..." The voice was soft, melodious, like a lullaby her grandmother used to sing. "Come closer..."

She stepped forward, her bare feet sinking into the cool sand. The water lapped at her toes, surprisingly warm despite the autumn chill. Each wave seemed to beckon her deeper into the mysterious blue.

As she waded further, the whispers grew stronger, more distinct. They spoke of lost civilizations beneath the waves, of treasures beyond imagination, of a destiny she never knew was hers.

The moon's reflection danced on the water's surface, creating a pathway of light that seemed to lead directly to her. Maya took another step, then another, drawn by a force she couldn't understand but somehow trusted completely.

This was just the beginning of her journey into the depths of wonder.`
        },
        {
          pageNumber: 2, 
          title: "Chapter 1: The Deep Call (continued)",
          content: `The water rose to her waist now, and Maya felt a strange tingling sensation spreading through her body. It was as if the ocean itself was awakening something dormant within her, something that had been sleeping for far too long.

"Do not be afraid," whispered a voice closer than the others. "You are one of us now."

Maya turned toward the voice but saw only the endless expanse of moonlit water. Yet she felt a presence there, ancient and wise, watching her with eyes older than time.

Her grandmother's stories came flooding back – tales of women who could speak to the sea, who could dive to impossible depths and return with pearls that held the essence of dreams. Maya had always thought they were just stories.

But now, as the ocean sang to her in languages she somehow understood, she began to realize that some stories were memories in disguise.

The waves grew gentler around her, cradling her like a mother's embrace. Phosphorescent creatures danced in the water, creating trails of light that painted the darkness with magic.

"Your journey begins now," the whispers said in unison. "Will you answer the call?"

Maya closed her eyes, feeling the ancient power flowing through the water and into her soul. When she opened them again, she was no longer afraid.

She was ready.`
        }
      ]
    }
  };

  const currentBook = bookContent[book.title] || bookContent["Ocean's Whisper"];
  const totalPages = currentBook.pages.length;
  const currentPageContent = currentBook.pages[currentPage - 1];

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const toggleBookmark = () => {
    const bookmark = { page: currentPage, title: currentPageContent.title };
    if (bookmarks.find(b => b.page === currentPage)) {
      setBookmarks(bookmarks.filter(b => b.page !== currentPage));
    } else {
      setBookmarks([...bookmarks, bookmark]);
    }
  };

  const isBookmarked = bookmarks.find(b => b.page === currentPage);

  return (
    <div className="book-reader" style={{ filter: `brightness(${brightness}%)` }}>
      {/* Reader Header */}
      <div className="reader-header">
        <div className="header-left">
          <button className="back-btn" onClick={onClose}>← Back to Library</button>
          <div className="book-info">
            <h2>{book.title}</h2>
            <p>by {book.author}</p>
          </div>
        </div>
        
        <div className="header-right">
          <button 
            className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
            onClick={toggleBookmark}
          >
            {isBookmarked ? '🔖' : '🏷️'}
          </button>
          <button 
            className="settings-btn"
            onClick={() => setShowSettings(!showSettings)}
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Reading Settings Panel */}
      {showSettings && (
        <div className="settings-panel">
          <div className="setting-group">
            <label>Font Size</label>
            <div className="font-controls">
              <button onClick={() => setFontSize(Math.max(12, fontSize - 2))}>A-</button>
              <span>{fontSize}px</span>
              <button onClick={() => setFontSize(Math.min(24, fontSize + 2))}>A+</button>
            </div>
          </div>
          
          <div className="setting-group">
            <label>Brightness</label>
            <input 
              type="range" 
              min="50" 
              max="150" 
              value={brightness}
              onChange={(e) => setBrightness(e.target.value)}
              className="brightness-slider"
            />
            <span>{brightness}%</span>
          </div>
        </div>
      )}

      {/* Main Reading Area */}
      <div className="reading-area">
        <div className="page-container">
          <div className="page-header">
            <h3>{currentPageContent.title}</h3>
          </div>
          
          <div 
            className="page-content"
            style={{ fontSize: `${fontSize}px` }}
          >
            {currentPageContent.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Page Navigation */}
        <div className="page-navigation">
          <button 
            className="nav-btn prev" 
            onClick={prevPage}
            disabled={currentPage === 1}
          >
            ◀ Previous
          </button>
          
          <div className="page-indicator">
            <span className="current-page">{currentPage}</span>
            <span className="page-divider">of</span>
            <span className="total-pages">{totalPages}</span>
          </div>
          
          <button 
            className="nav-btn next" 
            onClick={nextPage}
            disabled={currentPage === totalPages}
          >
            Next ▶
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="reading-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(currentPage / totalPages) * 100}%` }}
          ></div>
        </div>
        <div className="progress-text">
          {Math.round((currentPage / totalPages) * 100)}% Complete
        </div>
      </div>

      {/* Touch Areas for Page Navigation */}
      <div className="touch-areas">
        <div className="touch-prev" onClick={prevPage}></div>
        <div className="touch-next" onClick={nextPage}></div>
      </div>
    </div>
  );
}

export default BookReader;