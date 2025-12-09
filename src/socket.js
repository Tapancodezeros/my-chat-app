import io from 'socket.io-client';

// Connect to the backend
export const socket = io.connect("http://localhost:3001");