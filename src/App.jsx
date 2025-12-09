import { useEffect, useState } from 'react';
import ChatWindow from './components/Chat/ChatWindow';
import { socket } from './socket';
import './App.css';

function App() {
  const [roomInfo, setRoomInfo] = useState({ room: "Not Connected", count: 0 });

  useEffect(() => {
    // Listen for room updates from server
    const handleRoomData = (data) => {
      setRoomInfo(data);
    };

    socket.on("room_data", handleRoomData);
    return () => socket.off("room_data", handleRoomData);
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className={`status-dot ${roomInfo.count > 0 ? 'online' : ''}`}></div>
        <div className="header-info">
          {/* Dynamic Header showing Room Name */}
          <h1>{roomInfo.room === "Not Connected" ? "React Chat" : `Room: ${roomInfo.room}`}</h1>
          <span className="user-count">
             {roomInfo.count > 0 ? `${roomInfo.count} online` : "Waiting to join..."}
          </span>
        </div>
      </header>
      {/* Pass callback to update header immediately on join */}
      <ChatWindow onRoomUpdate={setRoomInfo} />
    </div>
  );
}

export default App;