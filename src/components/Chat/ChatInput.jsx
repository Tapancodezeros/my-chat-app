import React, { useState } from 'react';

const ChatInput = ({ onSendMessage, onTyping }) => {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
    if (onTyping) onTyping(); // Notify parent component that typing happened
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    onSendMessage(text);
    setText("");
  };

  return (
    <form className="chat-input-container" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Type a message..." 
        value={text}
        onChange={handleChange}
      />
      <button type="submit">
        {/* Send Icon SVG */}
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
        </svg>
      </button>
    </form>
  );
};

export default ChatInput;