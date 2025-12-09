import React from 'react';

const MessageBubble = ({ message, isMyMessage }) => {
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
      
      {/* Show Avatar + Name for received messages */}
      {!isMyMessage && (
        <div className="message-header">
           <img src={message.avatar} alt="avatar" className="avatar-img" />
           <span className="message-sender">{message.senderName}</span>
        </div>
      )}
      
      <div className={`message-bubble ${isMyMessage ? 'my-message' : 'bot-message'}`}>
        <div className="message-text">{message.text}</div>
        <div className="message-time">{message.timestamp}</div>
      </div>
    </div>
  );
};

export default MessageBubble;