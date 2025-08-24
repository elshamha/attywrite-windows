import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [csrfToken, setCsrfToken] = useState('');

  // OAuth login handlers
  const handleGoogleLogin = () => {
    // Redirect to Google OAuth
    window.location.href = 'http://127.0.0.1:8081/accounts/google/login/';
  };

  const handleFacebookLogin = () => {
    // Redirect to Facebook OAuth
    window.location.href = 'http://127.0.0.1:8081/accounts/facebook/login/';
  };

  // Fetch CSRF token on component mount
  useEffect(() => {
    fetch('http://127.0.0.1:8081/api/csrf/', {
      credentials: 'include'
    })
      .then(response => response.json())
      .then(data => setCsrfToken(data.csrfToken))
      .catch(() => {
        console.warn('Could not fetch CSRF token, using fallback');
        setCsrfToken('fallback-token'); // Fallback for development
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Try real backend first
      const response = await fetch('http://127.0.0.1:8081/api/token/', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(csrfToken && csrfToken !== 'fallback-token' ? { 'X-CSRFToken': csrfToken } : {})
        },
        credentials: 'include',
        body: JSON.stringify({ username, password })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Login error:', response.status, errorData);
        throw new Error(errorData.detail || 'Invalid credentials');
      }
      
      const data = await response.json();
      console.log('Login successful, token received:', !!data.access);
      onLogin(data.access);
      navigate('/');
    } catch (err) {
      console.error('Login catch block:', err.message, err);
      // If backend fails, use demo mode
      if (err.message.includes('Failed to fetch') || err.message.includes('fetch')) {
        console.warn('Backend not available, using demo mode');
        const demoUser = localStorage.getItem('demoUser');
        if (demoUser) {
          const user = JSON.parse(demoUser);
          if (user.username === username) {
            setTimeout(() => {
              onLogin('demo-token-' + Date.now());
              navigate('/');
              setLoading(false);
            }, 1000);
            return;
          }
        }
        // Allow any login in demo mode
        setTimeout(() => {
          onLogin('demo-token-' + Date.now());
          navigate('/');
          setLoading(false);
        }, 1000);
        return;
      }
      setError(`Login failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="login-background">
        <div className="floating-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
      </div>
      
      {/* Login Container */}
      <div className="login-container">
        {/* App Logo/Title */}
        <div className="login-header">
          <div className="app-icon">✍️</div>
          <h1 className="app-title">A Writer's Web Dream</h1>
          <p className="app-subtitle">Where stories come to life</p>
        </div>

        {/* Login Form */}
        <div className="login-form-container">
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <div className="input-icon">👤</div>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                className="login-input"
              />
            </div>
            
            <div className="input-group">
              <div className="input-icon">🔒</div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="login-input"
              />
            </div>

            <button type="submit" disabled={loading} className="login-button">
              {loading ? (
                <div className="loading-spinner">
                  <div className="spinner"></div>
                  <span>Signing in...</span>
                </div>
              ) : (
                <span>Enter Your Dream</span>
              )}
            </button>
          </form>


          {/* OAuth Buttons */}
          <div className="oauth-buttons">
            <button onClick={handleGoogleLogin} className="oauth-button google-button">
              <div className="oauth-icon">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              <span>Google</span>
            </button>

            <button onClick={handleFacebookLogin} className="oauth-button facebook-button">
              <div className="oauth-icon">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <span>Facebook</span>
            </button>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <div className="login-footer">
            <p>✨ Contact admin to create account ✨</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
