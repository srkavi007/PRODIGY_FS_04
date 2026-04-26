const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  const { receiver, content } = req.body;

  const message = await Message.create({
    sender: req.user,
    receiver,
    content,
  });

  res.json(message);
};

exports.getMessages = async (req, res) => {
  const { userId } = req.params;

  const messages = await Message.find({
    $or: [
      { sender: req.user, receiver: userId },
      { sender: userId, receiver: req.user },
    ],
  });

  res.json(messages);
};