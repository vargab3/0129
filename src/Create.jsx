import React, { useState } from 'react';
import axios from 'axios';

const Create = ({ onBack }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://itmp.sulla.hu/users', { email });
      alert('Új felhasználó létrehozva!');
      onBack();
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Új felhasználó létrehozása</h1>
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
        <button type="submit" className="btn btn-primary me-2">Létrehozás</button>
        <button type="button" className="btn btn-secondary" onClick={onBack}>Mégse</button>
      </form>
    </div>
  );
};

export default Create;
