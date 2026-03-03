import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import BoardFeed from './components/BoardFeed';

function App() {
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);

  // 🌟 NEW: Fetch messages from Django whenever a user logs in
  useEffect(() => {
    if (activeUser) {
      // Notice how we pass the user's name to the URL so Django can filter the privacy rules!
      fetch(`${import.meta.env.VITE_API_URL}/api/messages/?user=${activeUser}`)
        .then(response => response.json())
        .then(data => {
          setMessages(data);
        })
        .catch(error => console.error("Error fetching messages:", error));
    }
  }, [activeUser]);

  // 🌟 NEW: Send the new message to Django to save permanently
  const handleNewMessage = async (newMessage) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: activeUser,
          content: newMessage.content,
          link: newMessage.link,
          is_private: newMessage.isPrivate 
        }),
      });

      if (response.ok) {
        const savedMessage = await response.json();
        setMessages([savedMessage, ...messages]);
      } else {
        // 🌟 NEW: This will tell us EXACTLY what Django is unhappy about
        const errorData = await response.json();
        alert(`Backend refused the message: ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      alert(`Network error! Is the Django server running? Error: ${error.message}`);
    }
  };


  // 🌟 NEW: Send a reply to a specific message
  const handlePostReply = async (messageId, replyContent) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages/${messageId}/reply/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: activeUser,
          content: replyContent,
        }),
      });

      if (response.ok) {
        const savedReply = await response.json();
        
        // Update our React state to show the new reply instantly without reloading
        setMessages(messages.map(msg => {
          if (msg.id === messageId) {
            // Add the new reply to the existing message's replies array
            return { ...msg, replies: [...(msg.replies || []), savedReply] };
          }
          return msg;
        }));
      } else {
        const errorData = await response.json();
        alert(`Failed to save reply: ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      alert(`Network error saving reply: ${error.message}`);
    }
  };

  // 🌟 NEW: Toggle the hug on a message
  const handleToggleHug = async (messageId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages/${messageId}/hug/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: activeUser }),
      });

      if (response.ok) {
        const data = await response.json();
        // Update the specific message with the new hug data
        setMessages(messages.map(msg => {
          if (msg.id === messageId) {
            return { ...msg, hug_count: data.hug_count, hugged_by: data.hugged_by };
          }
          return msg;
        }));
      }
    } catch (error) {
      console.error("Failed to send hug:", error);
    }
  };

  const handleLogout = () => {
    setActiveUser(null);
    setMessages([]); // Clear the board when locking up
  };

  if (!activeUser) {
    return <LoginScreen onLogin={(username) => setActiveUser(username)} />;
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p style={{ color: '#948D9B', fontSize: '1.1rem', fontFamily: 'Nunito, sans-serif' }}>
          Resting here as: <strong style={{ color: '#B279A7' }}>{activeUser}</strong>
        </p>
        <button 
          onClick={handleLogout}
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer', 
            backgroundColor: 'transparent',
            color: '#D387AB',
            border: '1px solid #D387AB',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontFamily: 'Nunito, sans-serif',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = '#D387AB';
            e.target.style.color = 'white';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = '#D387AB';
          }}
        >
          Lock & Leave
        </button>
      </div>
      
      <BoardFeed 
        currentUser={activeUser} 
        messages={messages} 
        onPostMessage={handleNewMessage} 
        onPostReply={handlePostReply}
        onToggleHug={handleToggleHug}
      />
    </div>
  );
}

export default App;