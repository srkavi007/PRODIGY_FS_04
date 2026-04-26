import React, { useState, useEffect, useRef } from 'react';

function ChatWindow({ selectedUser, messages, onSendMessage, loading, currentUser }) {
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    setSending(true);
    try {
      await onSendMessage(messageText);
      setMessageText('');
    } finally {
      setSending(false);
    }
  };

  if (!selectedUser) {
    return (
      <div className="chat-window empty">
        <div className="empty-chat-state">
          <div className="empty-icon">💬</div>
          <h2>No conversation selected</h2>
          <p>Choose a user from the list to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-window-header">
        <div className="chat-user-info">
          <div className="chat-avatar">
            {selectedUser.username.charAt(0).toUpperCase()}
          </div>
          <div className="chat-details">
            <h3>{selectedUser.username}</h3>
            <span className={`status-indicator ${selectedUser.status || 'offline'}`}>
              {selectedUser.status || 'offline'}
            </span>
          </div>
        </div>
      </div>

      <div className="messages-area">
        {loading ? (
          <div className="loading-messages">
            <div className="spinner"></div>
            <p>Loading messages...</p>
          </div>
        ) : messages && messages.length > 0 ? (
          <div className="messages-list">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`message ${msg.sender === currentUser?._id ? 'sent' : 'received'}`}
              >
                <div className="message-bubble">
                  <p className="message-content">{msg.content}</p>
                  <span className="message-time">
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        ) : (
          <div className="no-messages">
            <p>No messages yet. Start the conversation!</p>
          </div>
        )}
      </div>

      <form onSubmit={handleSendMessage} className="message-input-area">
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Type a message..."
          disabled={sending}
          className="message-input"
        />
        <button
          type="submit"
          disabled={sending || !messageText.trim()}
          className="btn btn-send"
        >
          {sending ? (
            <span className="spinner-small"></span>
          ) : (
            <span>Send</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default ChatWindow;
