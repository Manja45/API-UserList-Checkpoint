import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch users');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="user-list-container">
      <h1>Users List</h1>
      <div className="users-grid">
        {listOfUser.map(user => (
          <div key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p className="username">@{user.username}</p>
            <p className="email">{user.email}</p>
            <div className="user-info">
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Website:</strong> {user.website}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
            </div>
            <div className="address">
              <p><strong>Address:</strong></p>
              <p>{user.address.street}, {user.address.city}</p>
              <p>{user.address.zipcode}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
     );
};

export default UserList;