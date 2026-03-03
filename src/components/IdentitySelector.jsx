import React from 'react';
import './IdentitySelector.css'; // We'll create this next

function IdentitySelector({ onSelectUser }) {
  const friends = ['Favour', 'Tryphena', 'Samuel', 'Mr. Ladejobi'];

  return (
    <div className="identity-container">
      <h2>Who is dropping a message today?</h2>
      <div className="bento-grid">
        {friends.map((friend) => (
          <button 
            key={friend} 
            className="bento-card"
            onClick={() => onSelectUser(friend)}
          >
            <h3>{friend}</h3>
          </button>
        ))}
      </div>
    </div>
  );
}

export default IdentitySelector;