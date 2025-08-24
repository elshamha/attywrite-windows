import React, { useState, useEffect } from 'react';
import './WelcomeScreen.css';

function WelcomeScreen({ onContinue }) {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimationPhase(1), 1000);
    const timer2 = setTimeout(() => setAnimationPhase(2), 3000);
    const timer3 = setTimeout(() => setAnimationPhase(3), 5000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleEnterApp = () => {
    setAnimationPhase(4); // Trigger exit animation
    setTimeout(() => onContinue(), 1000);
  };

  return (
    <div className={`welcome-screen ${animationPhase >= 4 ? 'exiting' : ''}`}>
      {/* Floating Orbs Container */}
      <div className="orbs-container">
        {[...Array(12)].map((_, index) => (
          <div 
            key={index}
            className={`floating-orb orb-${index + 1} ${animationPhase >= 1 ? 'active' : ''}`}
            style={{
              '--delay': `${index * 0.3}s`,
              '--duration': `${4 + (index % 3)}s`
            }}
          >
            <div className="orb-inner">
              <div className="orb-glow"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Bubbles */}
      <div className="bubbles-container">
        {[...Array(8)].map((_, index) => (
          <div 
            key={index}
            className={`interactive-bubble bubble-${index + 1} ${animationPhase >= 2 ? 'visible' : ''}`}
            onClick={() => {
              // Add ripple effect on click
              const bubble = document.querySelector(`.bubble-${index + 1}`);
              bubble.classList.add('clicked');
              setTimeout(() => bubble.classList.remove('clicked'), 600);
            }}
          >
            <div className="bubble-content">
              {index === 0 && '✍️'}
              {index === 1 && '📚'}
              {index === 2 && '🌟'}
              {index === 3 && '💭'}
              {index === 4 && '🎨'}
              {index === 5 && '📝'}
              {index === 6 && '✨'}
              {index === 7 && '🔮'}
            </div>
          </div>
        ))}
      </div>

      {/* Welcome Content */}
      <div className={`welcome-content ${animationPhase >= 1 ? 'visible' : ''}`}>
        <div className="app-logo">
          <div className="logo-orb">
            <div className="logo-inner">✍️</div>
          </div>
        </div>
        
        <h1 className={`app-title ${animationPhase >= 2 ? 'visible' : ''}`}>
          Writer's Web Dream
        </h1>
        
        <p className={`app-tagline ${animationPhase >= 3 ? 'visible' : ''}`}>
          Where imagination meets reality
        </p>
        
      </div>

      {/* Floating Egyptian Eye Enter Button */}
      {animationPhase >= 3 && (
        <div className="egyptian-eye-button" onClick={handleEnterApp}>
          <div className="eye-container">
            <div className="eye-outer">
              <div className="eye-inner">
                <div className="eye-pupil"></div>
                <div className="eye-highlight"></div>
              </div>
              <div className="eye-makeup-top"></div>
              <div className="eye-makeup-bottom"></div>
              <div className="eye-tear"></div>
            </div>
            <div className="enter-text">Enter Your Dream</div>
          </div>
        </div>
      )}

      {/* Ambient particles */}
      <div className="ambient-particles">
        {[...Array(20)].map((_, index) => (
          <div 
            key={index}
            className="particle"
            style={{
              '--delay': `${index * 0.2}s`,
              '--x': `${Math.random() * 100}%`,
              '--y': `${Math.random() * 100}%`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default WelcomeScreen;