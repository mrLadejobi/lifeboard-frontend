import React, { useState } from 'react';
import './LoginScreen.css'; // We'll reuse the glassmorphism styles here

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Temporary hardcoded check until we connect the Python backend
    const validUsers = ['Favour', 'Tryphena', 'Samuel', 'Saanumi'];
    
    if (validUsers.includes(username) && password === 'safe2026') {
      onLogin(username);
    } else {
      setError('Hmm, those details do not match. Try again softly.');
      setPassword(''); // clear password field on error
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="welcome-title">A Safe Space.</h1>
        <p className="welcome-subtitle">
          For when life gets busy, and life gets "life". <br/>
          Sign in to your private space.
        </p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <input 
            type="text" 
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError('');
            }}
            placeholder="Your Name (e.g., Favour)"
            required
          />
          <input 
            type="password" 
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            placeholder="Your Password"
            required
          />
          <button type="submit">Enter Space</button>
        </form>
        
        {error && <p className="error-text">{error}</p>}
      </div>
    </div>
  );
}

export default LoginScreen;