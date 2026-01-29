import React, { useState } from 'react';
import './App.css';
import List from './List';
import Single from './Single';
import Mod from './Mod';
import Del from './Del';
import Create from './Create';

function App() {
  const [view, setView] = useState('list');
  const [selectedUserId, setSelectedUserId] = useState(null);

  const handleView = (id) => {
    setSelectedUserId(id);
    setView('single');
  };

  const handleEdit = (id) => {
    setSelectedUserId(id);
    setView('edit');
  };

  const handleDelete = (id) => {
    setSelectedUserId(id);
    setView('delete');
  };

  const handleCreate = () => {
    setView('create');
  };

  const handleBack = () => {
    setView('list');
    setSelectedUserId(null);
  };

  const renderView = () => {
    switch (view) {
      case 'list':
        return <List onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />;
      case 'single':
        return <Single userId={selectedUserId} onBack={handleBack} />;
      case 'edit':
        return <Mod userId={selectedUserId} onBack={handleBack} />;
      case 'delete':
        return <Del userId={selectedUserId} onCancel={handleBack} onDeleteSuccess={handleBack} />;
      case 'create':
        return <Create onBack={handleBack} />;
      default:
        return <List onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />;
    }
  };

  return (
    <div className="App">
      <h1>Felhasználókezelő</h1>
      {renderView()}
      <button className="create-button" onClick={handleCreate}>Új felhasználó létrehozása</button>
    </div>
  );
}

export default App;
