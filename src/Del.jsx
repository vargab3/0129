import React from 'react';
import axios from 'axios';

const Del = ({ userId, onCancel, onDeleteSuccess }) => {
  const handleDelete = async () => {
    try {
      await axios.delete(`https://itmp.sulla.hu/users/${userId}`);
      alert('Felhasználó törölve!');
      onDeleteSuccess();
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  return (
    <div className="container mt-4 text-center">
      <h1 className="mb-4">Biztosan törölni szeretnéd?</h1>
      <button className="btn btn-danger me-2" onClick={handleDelete}>Igen</button>
      <button className="btn btn-secondary" onClick={onCancel}>Nem</button>
    </div>
  );
};

export default Del;
