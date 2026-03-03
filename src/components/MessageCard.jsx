import React, { useState } from 'react';

// Notice we make sure onToggleHug is listed in the props here!
function MessageCard({ message, currentUser, onPostReply, onToggleHug }) {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    
    onPostReply(message.id, replyText);
    setReplyText('');
    setIsReplying(false);
  };

  // Safe check to see if the current user has hugged this specific message
  const hasHugged = message.hugged_by?.includes(currentUser);

  return (
    <div className={`message-card ${message.is_private ? 'private' : ''}`}>
      <div className="message-header">
        <strong>{message.sender}</strong>
        <span className="timestamp">{message.timestamp}</span>
      </div>
      <p className="message-content">{message.content}</p>
      
      {message.link && (
        <a href={message.link} target="_blank" rel="noopener noreferrer" className="message-link">
          🔗 Attached Link
        </a>
      )}
      {message.is_private && <span className="private-badge">Private 🔒</span>}

      <div className="replies-section">
        {/* The List of Replies */}
        {message.replies && message.replies.length > 0 && (
          <div className="replies-list">
            {message.replies.map((reply) => (
              <div key={reply.id} className="reply-item">
                <strong>{reply.sender}: </strong> 
                <span>{reply.content}</span>
                <span className="reply-timestamp">{reply.timestamp}</span>
              </div>
            ))}
          </div>
        )}

        {/* The Hug and Reply Action Buttons */}
        <div className="action-buttons" style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
          <button 
            className={`hug-btn ${hasHugged ? 'hugged' : ''}`} 
            onClick={() => onToggleHug(message.id)}
            style={{
              background: hasHugged ? 'var(--pink-orchid)' : 'transparent',
              border: '1px solid var(--old-rose)',
              borderRadius: '20px',
              padding: '6px 12px',
              cursor: 'pointer',
              color: 'var(--amethyst-smoke)',
              transition: 'all 0.2s',
              fontFamily: 'Nunito, sans-serif',
              fontWeight: '600'
            }}
          >
            🫂 {message.hug_count > 0 ? message.hug_count : 'Hug'}
          </button>

          <button 
            className="reply-toggle-btn" 
            onClick={() => setIsReplying(!isReplying)}
          >
            {isReplying ? 'Cancel' : '💬 Reply'}
          </button>
        </div>

        {/* The Reply Input Box */}
        {isReplying && (
          <form onSubmit={handleReplySubmit} className="reply-form">
            <input 
              type="text" 
              placeholder="Write a comforting reply..." 
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              autoFocus
            />
            <button type="submit">Send</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default MessageCard;