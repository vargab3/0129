import React, { useEffect, useState } from 'react';
import axios from 'axios';

const List = ({ onView, onEdit, onDelete }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://itmp.sulla.hu/users');
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Felhasználók listája</h1>
      <ul className="list-group">
        {users.map(user => (
          <li key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span>{user.email}</span>
            <div>
              <button className="btn btn-link text-primary me-2" onClick={() => onView(user.id)}>
                <i className="bi bi-eye"></i>
              </button>
              <button className="btn btn-link text-warning me-2" onClick={() => onEdit(user.id)}>
                <i className="bi bi-pencil-square"></i>
              </button>
              <button className="btn btn-link text-danger" onClick={() => onDelete(user.id)}>
                <i className="bi bi-trash3"></i>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;
