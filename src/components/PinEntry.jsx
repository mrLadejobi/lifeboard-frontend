import React, { useState } from 'react';
import './PinEntry.css';

function PinEntry({ onUnlock }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === '2026') { 
      onUnlock();
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="pin-container">
      <div className="pin-box">
        <h1 className="welcome-title">A Safe Space.</h1>
        <p className="welcome-subtitle">
          For when life gets busy, and life gets "life". <br/>
          Drop a note, leave a prayer, or just breathe.
        </p>
        
        <form onSubmit={handleSubmit} className="pin-form">
          <input 
            type="password" 
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError(false);
            }}
            placeholder="****"
            maxLength="4"
          />
          <button type="submit">Enter Space</button>
        </form>
        
        {error && <p className="error-text">Ah, incorrect PIN. Try again gently!</p>}
      </div>
    </div>
  );
}

export default PinEntry;