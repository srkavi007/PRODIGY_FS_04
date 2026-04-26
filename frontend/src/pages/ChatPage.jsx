import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import api from "../services/api";
import { connectSocket, sendMessage, onReceiveMessage } from "../services/socket";
import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";

function ChatPage() {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messageLoading, setMessageLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Initialize socket connection
    const socket = connectSocket();
    
    // Fetch users list
    fetchUsers();
    
    // Listen for incoming messages
    onReceiveMessage((msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      // Cleanup on unmount
    };
  }, []);

  // Fetch all users except current user
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/users/");
      // Check if response.data is an array or object with users property
      const usersList = Array.isArray(response.data) ? response.data : response.data.users || [];
      const filteredUsers = usersList.filter(u => u._id !== user?._id);
      setUsers(filteredUsers);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load old messages when user is selected
  const handleUserSelect = async (selectedUserData) => {
    try {
      setSelectedUser(selectedUserData);
      setMessageLoading(true);
      setMessages([]);
      
      // Load old messages from database
      const response = await api.get(`/messages/${selectedUserData._id}`);
      setMessages(response.data || []);
    } catch (error) {
      console.error("Failed to load messages:", error);
    } finally {
      setMessageLoading(false);
    }
  };

  // Send message - API save + Socket send
  const handleSendMessage = async (content) => {
    if (!selectedUser || !content.trim()) return;

    try {
      // Save to database via API
      const response = await api.post("/messages", {
        receiver: selectedUser._id,
        content,
      });

      const newMessage = response.data;
      
      // Send via Socket for real-time delivery
      sendMessage(selectedUser._id, newMessage);
      
      // Update local state
      setMessages(prev => [...prev, newMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="chat-page">
      {/* Header */}
      <header className="chat-header">
        <div className="header-left">
          <button 
            className="sidebar-toggle-btn" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <h1>💬 ChatApp</h1>
        </div>
        <div className="header-right">
          <Link to="/profile" className="user-info profile-link">
            <div className="user-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <span className="username">{user?.username || "User"}</span>
              <span className="email">{user?.email}</span>
            </div>
            <span className="status online">●</span>
          </Link>
          <button onClick={logout} className="btn btn-logout">
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="chat-container">
        {/* Users Sidebar */}
        <div className={`sidebar-wrapper ${sidebarOpen ? 'open' : 'closed'}`}>
          <UserList
            users={users}
            selectedUser={selectedUser}
            onSelectUser={handleUserSelect}
            loading={loading}
          />
        </div>

        {/* Chat Window */}
        <ChatWindow
          selectedUser={selectedUser}
          messages={messages}
          onSendMessage={handleSendMessage}
          loading={messageLoading}
          currentUser={user}
        />
      </div>
    </div>
  );
}

export default ChatPage;