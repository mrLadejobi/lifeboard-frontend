import React, { useState } from 'react';
import './Board.css'; // We will use one CSS file for the board and creator

function MessageCreator({ currentUser, onPostMessage }) {
  const [content, setContent] = useState('');
  const [link, setLink] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    // Create a temporary message object to pass up to the board
    const newMessage = {
      id: Date.now(), // Temporary ID until we connect a database
      sender: currentUser,
      content: content,
      link: link,
      isPrivate: isPrivate,
      timestamp: new Date().toLocaleDateString(),
    };

    onPostMessage(newMessage);
    
    // Clear the form after posting
    setContent('');
    setLink('');
    setIsPrivate(false);
  };

  return (
    <div className="creator-card">
      <h3>Drop a note, {currentUser} ✍️</h3>
      <form onSubmit={handleSubmit}>
        <textarea 
          placeholder="Write an update, a prayer, or just vent about life..." 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="4"
          required
        />
        
        <input 
          type="url" 
          placeholder="Optional: Drop a link (TikTok, article, etc.)" 
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <div className="form-footer">
          <label className="private-toggle">
            <input 
              type="checkbox" 
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
            />
            Make private (Only Tryphena will see this) 🔒
          </label>
          <button type="submit">Post Message</button>
        </div>
      </form>
    </div>
  );
}

export default MessageCreator;