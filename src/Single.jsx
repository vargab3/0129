import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Single = ({ userId, onBack }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`https://itmp.sulla.hu/users/${userId}`);
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };

    fetchUser();
  }, [userId]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Felhasználó adatai</h1>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Email:</h5>
          <p className="card-text">{user.email}</p>
          <button className="btn btn-secondary" onClick={onBack}>Vissza</button>
        </div>
      </div>
    </div>
  );
};

export default Single;
