import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchRooms();
  }, [isAuthenticated, navigate]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const response = await api.get('/rooms');
      setRooms(response.data.rooms);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRoom = (room) => {
    navigate(`/chat/${room._id}`);
  };

  const handleCreateRoom = async (roomName) => {
    try {
      const response = await api.post('/rooms', { name: roomName });
      setRooms([...rooms, response.data.room]);
    } catch (error) {
      console.error('Failed to create room:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="home">
      <Navbar />
      <div className="home-content">
        <Sidebar rooms={rooms} onSelectRoom={handleSelectRoom} onCreateRoom={handleCreateRoom} />
        <div className="home-main">
          <h2>Welcome to Chat App</h2>
          <p>Select a room or create a new one to start chatting</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
