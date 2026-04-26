import { useState, useEffect } from "react";
import API from "../services/api";
import socket from "../services/socket";
import { useAuth } from "../context/AuthContext";

function ChatBox({ selectedUser }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (selectedUser) loadMessages();
  }, [selectedUser]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages(prev => [...prev, msg]);
    });
  }, []);

  const loadMessages = async () => {
    const { data } = await API.get(`/messages/${selectedUser._id}`);
    setMessages(data);
  };

  const sendMessage = async () => {
    await API.post("/messages", {
      receiver: selectedUser._id,
      content: text,
    });

    socket.emit("sendMessage", {
      sender: user._id,
      receiver: selectedUser._id,
      content: text,
    });

    setMessages([...messages, { sender: user._id, content: text }]);
    setText("");
  };

  if (!selectedUser) return <div>Select a user</div>;

  return (
    <div style={{ flex: 1 }}>
      <h3>{selectedUser.username}</h3>

      <div>
        {messages.map((m, i) => (
          <div key={i}>
            {m.sender === user._id ? "Me: " : "Other: "} {m.content}
          </div>
        ))}
      </div>

      <input value={text} onChange={(e)=>setText(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatBox;