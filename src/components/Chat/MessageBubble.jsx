import React from 'react';

const MessageBubble = ({ message, isMyMessage }) => {
  // Special style for System messages (Joined/Left)
  if (message.senderId === "system") {
    return (
      <div className="message-container" style={{ alignSelf: 'center', maxWidth: '100%' }}>
         <div className="system-message">
            {message.text} • {message.timestamp}
         </div>
      </div>
    );
  }

  return (
    <div className={`message-container ${isMyMessage ? 'my-container' : 'bot-container'}`}>
      {!isMyMessage && <div className="message-sender">{message.senderName}</div>}
      
      <div className={`message-bubble ${isMyMessage ? 'my-message' : 'bot-message'}`}>
        <div className="message-text">{message.text}</div>
        <div className="message-time">{message.timestamp}</div>
      </div>
    </div>
  );
};

export default MessageBubble;