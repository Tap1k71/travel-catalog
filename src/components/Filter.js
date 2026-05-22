import React from 'react';

function Filter({ countries, selectedCountry, onSelectCountry }) {
  return (
    <div style={{ margin: '20px' }}>
      <label>Filter by country: </label>
      <select 
        value={selectedCountry} 
        onChange={(e) => onSelectCountry(e.target.value)}
        style={{ marginLeft: '10px', padding: '5px 10px', fontSize: '16px' }}
      >
        <option value="">All</option>
        {countries.map(country => (
          <option key={country} value={country}>{country}</option>
        ))}
      </select>
    </div>
  );
}

export default Filter;