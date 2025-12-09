import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';

const ChatInput = ({ onSendMessage, onTyping }) => {
  const [text, setText] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  const handleChange = (e) => {
    setText(e.target.value);
    if (onTyping) onTyping();
  };

  const onEmojiClick = (emojiObject) => {
    setText((prev) => prev + emojiObject.emoji);
    setShowPicker(false); // Close picker after selection
    if (onTyping) onTyping();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    onSendMessage(text);
    setText("");
    setShowPicker(false);
  };

  return (
    <div className="input-wrapper">
      {/* Emoji Picker Popup */}
      {showPicker && (
        <div className="emoji-picker-container">
          <EmojiPicker onEmojiClick={onEmojiClick} width={300} height={400} />
        </div>
      )}

      <form className="chat-input-container" onSubmit={handleSubmit}>
        {/* Emoji Toggle Button */}
        <button 
          type="button" 
          className="emoji-button" 
          onClick={() => setShowPicker(!showPicker)}
        >
          😊
        </button>

        <input 
          type="text" 
          placeholder="Type a message..." 
          value={text}
          onChange={handleChange}
          onClick={() => setShowPicker(false)} // Close if user clicks input
        />

        <button type="submit" className="send-button">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ChatInput;