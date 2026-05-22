import React, { useState } from 'react';

function AddTravelForm({ onAddTravel }) {
  const [country, setCountry] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country || !title) return;
    onAddTravel({
      id: Date.now(),
      country,
      title,
      description,
      likes: 0,
    });
    setCountry('');
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} style={{
      maxWidth: '400px',
      margin: '20px auto',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '12px',
      background: '#f9f9f9'
    }}>
      <h2>✈️ Add new travel</h2>
      <input 
        type="text"
        placeholder="Country" 
        value={country} 
        onChange={(e) => setCountry(e.target.value)}
        style={{ width: '90%', padding: '8px', margin: '8px 0' }}
      />
      <input 
        type="text"
        placeholder="Title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: '90%', padding: '8px', margin: '8px 0' }}
      />
      <textarea 
        placeholder="Description" 
        value={description} 
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: '90%', padding: '8px', margin: '8px 0' }}
      />
      <button type="submit" style={{
        background: '#2c7da0',
        color: 'white',
        padding: '8px 16px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
      }}>
        Add Travel
      </button>
    </form>
  );
}

export default AddTravelForm;