import React from 'react';

function TravelCard({ id, country, title, description, likes, onLike }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '12px',
      padding: '16px',
      margin: '12px',
      width: '280px',
      background: 'white',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h3>{title}</h3>
      <p style={{ color: '#2c7da0', fontWeight: 'bold' }}>📍 {country}</p>
      <p>{description}</p>
      <button 
        onClick={() => onLike(id)}
        style={{
          background: '#ff6b6b',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '20px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        ❤️ {likes}
      </button>
    </div>
  );
}

export default TravelCard;