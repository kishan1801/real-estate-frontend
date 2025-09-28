// frontend/src/services/socket.js
import { io } from "socket.io-client";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

// single socket instance
const socket = io(API_BASE, {
  autoConnect: false,
  transports: ["websocket", "polling"],
});

export default socket;
