import React, { useState, useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import { socket } from '../../socket';

const NOTIFICATION_SOUND = "https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3";

const ChatWindow = ({ onRoomUpdate }) => { 
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [isJoined, setIsJoined] = useState(false);
  const [typingStatus, setTypingStatus] = useState("");
  
  const messagesEndRef = useRef(null);
  const audioRef = useRef(new Audio(NOTIFICATION_SOUND));

  useEffect(() => {
    const handleReceiveMessage = (data) => {
      setMessages((prev) => [...prev, data]);
      if (data.senderId !== socket.id && data.senderId !== "system") {
        audioRef.current.play().catch(e => console.log("Audio play failed", e));
      }
    };
    
    const handleTyping = (data) => {
      setTypingStatus(`${data.name} is typing...`);
      setTimeout(() => setTypingStatus(""), 2000);
    };

    socket.on("receive_message", handleReceiveMessage);
    socket.on("display_typing", handleTyping);

    return () => {
      socket.off("receive_message", handleReceiveMessage);
      socket.off("display_typing", handleTyping);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const joinRoom = () => {
    if (username !== "" && room !== "") {
      socket.emit("join_room", { room, name: username });
      setIsJoined(true);
      if (onRoomUpdate) onRoomUpdate({ room, count: 1 });
    }
  };

  const handleSendMessage = (text) => {
    // Generate a consistent avatar based on the username
    // We use DiceBear API (completely free, no key needed)
    const avatarUrl = `https://api.dicebear.com/9.x/adventurer/svg?seed=${username}`;

    const messageData = {
      id: Date.now(),
      room: room,
      text: text,
      senderId: socket.id,
      senderName: username,
      avatar: avatarUrl, // Add Avatar to the message data
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    socket.emit("send_message", messageData);
  };

  const handleTyping = () => {
    socket.emit("typing", { room, name: username });
  };

  if (!isJoined) {
    return (
      <div className="login-overlay">
        <div className="login-box">
          <h2>Join a Room</h2>
          <input 
            type="text" 
            placeholder="Display Name" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="text" 
            placeholder="Room ID (e.g. General)" 
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && joinRoom()}
          />
          <button onClick={joinRoom}>Join Chat</button>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="messages-list">
        {messages.map((msg) => (
          <MessageBubble 
            key={msg.id} 
            message={msg} 
            isMyMessage={msg.senderId === socket.id} 
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="typing-status">
         {typingStatus && <span>{typingStatus}</span>}
      </div>

      <ChatInput onSendMessage={handleSendMessage} onTyping={handleTyping} />
    </div>
  );
};

export default ChatWindow;