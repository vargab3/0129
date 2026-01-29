import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Mod = ({ userId, onBack }) => {
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`https://itmp.sulla.hu/users/${userId}`);
        setEmail(response.data.email);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };

    fetchUser();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`https://itmp.sulla.hu/users/${userId}`, { email });
      alert('Felhasználó frissítve!');
      onBack();
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Felhasználó módosítása</h1>
      <form onSubmit={handleSubmit} className="mb-3">
        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary me-2">Mentés</button>
        <button type="button" className="btn btn-secondary" onClick={onBack}>Mégse</button>
      </form>
    </div>
  );
};

export default Mod;
