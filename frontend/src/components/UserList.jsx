import React from 'react';

function UserList({ users, selectedUser, onSelectUser, loading }) {
  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h2>Users</h2>
        <span className="user-count">{users?.length || 0}</span>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      ) : users && users.length > 0 ? (
        <ul className="user-list">
          {users.map((u) => (
            <li
              key={u.id}
              className={`user-item ${selectedUser?.id === u.id ? "active" : ""}`}
              onClick={() => onSelectUser(u)}
            >
              <div className="user-avatar">
                {u.username.charAt(0).toUpperCase()}
              </div>
              <div className="user-details">
                <div className="user-name">{u.username}</div>
                <div className="user-status">
                  <span className={`status-dot ${u.status || "offline"}`}></span>
                  <span className="status-text">{u.status || "offline"}</span>
                </div>
              </div>
              {selectedUser?.id === u.id && <div className="selected-indicator"></div>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <p>No users available</p>
        </div>
      )}
    </div>
  );
}

export default UserList;
