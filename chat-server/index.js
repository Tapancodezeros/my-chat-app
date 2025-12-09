const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

const userMap = new Map(); // Track users: socketId -> { name, room }

io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  // 1. Join Room Event
  socket.on("join_room", (data) => {
    const { room, name } = data;
    socket.join(room);
    
    // Save user info
    userMap.set(socket.id, { name, room });

    // Notify room that user joined
    const systemMessage = {
      id: Date.now(),
      text: `${name} has joined the chat`,
      senderName: "System",
      senderId: "system",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    // Broadcast to room (including sender so they see the welcome)
    io.to(room).emit("receive_message", systemMessage);
    
    // Update active user count for this room
    const roomSize = io.sockets.adapter.rooms.get(room)?.size || 0;
    io.to(room).emit("room_data", { room, count: roomSize });
  });

  // 2. Send Message Event (Room specific)
  socket.on("send_message", (data) => {
    // Send to everyone in the room (including sender)
    io.to(data.room).emit("receive_message", data);
  });

  // 3. Typing Event (Room specific)
  socket.on("typing", (data) => {
    socket.to(data.room).emit("display_typing", data);
  });

  // 4. Disconnect
  socket.on("disconnect", () => {
    const user = userMap.get(socket.id);
    if (user) {
      const { room, name } = user;
      
      // Notify room
      const systemMessage = {
        id: Date.now(),
        text: `${name} left the chat`,
        senderName: "System",
        senderId: "system",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      io.to(room).emit("receive_message", systemMessage);
      
      // Update count
      const roomSize = io.sockets.adapter.rooms.get(room)?.size || 0;
      io.to(room).emit("room_data", { room, count: roomSize });
      
      userMap.delete(socket.id);
    }
  });
});

server.listen(3001, () => {
  console.log("SERVER RUNNING ON PORT 3001");
});