const { Server } = require("socket.io");

let users = {};

const setupSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join", (userId) => {
      users[userId] = socket.id;
    });

    socket.on("sendMessage", ({ sender, receiver, content }) => {
      const receiverSocket = users[receiver];

      if (receiverSocket) {
        io.to(receiverSocket).emit("receiveMessage", {
          sender,
          content,
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};

module.exports = setupSocket;