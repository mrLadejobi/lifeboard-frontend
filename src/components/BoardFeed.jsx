import React from 'react';
import MessageCreator from './MessageCreator';
import MessageCard from './MessageCard';
import './Board.css';

// Added onToggleHug to the props list here
function BoardFeed({ currentUser, messages, onPostMessage, onPostReply, onToggleHug }) {
  return (
    <div className="board-container">
      <MessageCreator currentUser={currentUser} onPostMessage={onPostMessage} />
      
      <div className="message-list">
        {messages.length === 0 ? (
          <p className="empty-state">The jar is empty. Be the first to drop a note! ✨</p>
        ) : (
          messages.map((msg) => (
            <MessageCard 
              key={msg.id} 
              message={msg} 
              currentUser={currentUser} 
              onPostReply={onPostReply} 
              onToggleHug={onToggleHug} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default BoardFeed;