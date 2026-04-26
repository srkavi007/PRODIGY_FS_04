import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function ProfilePage() {
  const { user, logout, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [displayUser, setDisplayUser] = useState(user);
  
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.put('/users/profile', formData);
      const updatedUser = response.data.user;
      
      // Update the auth context and local state
      updateUserProfile(updatedUser);
      setDisplayUser(updatedUser);
      setFormData({
        username: updatedUser.username,
        email: updatedUser.email,
      });
      
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: displayUser?.username || '',
      email: displayUser?.email || '',
    });
    setIsEditing(false);
    setError('');
  };

  return (
    <div className="profile-page">
      {/* Header */}
      <header className="chat-header">
        <div className="header-left">
          <button onClick={() => navigate('/chat')} className="back-btn">
            ← Back to Chat
          </button>
        </div>
        <div className="header-right">
          <span className="page-title">My Profile</span>
          <button onClick={logout} className="btn btn-logout">
            Logout
          </button>
        </div>
      </header>

      {/* Profile Content */}
      <div className="profile-container">
        <div className="profile-card">
          {/* Profile Header */}
          <div className="profile-header">
            <div className="profile-avatar">
              {displayUser?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-title">
              <h2>{displayUser?.username}</h2>
              <p className="profile-email">{displayUser?.email}</p>
            </div>
          </div>

          {/* Messages */}
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Profile Content */}
          {!isEditing ? (
            <div className="profile-info">
              <div className="info-group">
                <label>Username</label>
                <p>{displayUser?.username}</p>
              </div>
              <div className="info-group">
                <label>Email</label>
                <p>{displayUser?.email}</p>
              </div>
              <div className="info-group">
                <label>Member Since</label>
                <p>{new Date(displayUser?.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="profile-actions">
                <button 
                  onClick={() => setIsEditing(true)} 
                  className="btn btn-primary"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="profile-form">
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button 
                  type="button" 
                  onClick={handleCancel}
                  className="btn btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
