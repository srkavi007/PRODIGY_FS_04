import { io } from "socket.io-client";

let socket = null;

export const connectSocket = () => {
  if (!socket) {
    const token = localStorage.getItem("token");
    socket = io("http://localhost:5000", {
      auth: {
        token: token || ""
      }
    });
  }
  return socket;
};

export const sendMessage = (roomId, message) => {
  if (socket) {
    socket.emit("sendMessage", { roomId, message });
  }
};

export const onReceiveMessage = (callback) => {
  if (socket) {
    socket.on("receiveMessage", callback);
  }
};

export const joinRoom = (roomId) => {
  if (socket) {
    socket.emit("joinRoom", { roomId });
  }
};

export const leaveRoom = (roomId) => {
  if (socket) {
    socket.emit("leaveRoom", { roomId });
  }
};

export default connectSocket();