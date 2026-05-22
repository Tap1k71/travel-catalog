import React, { useState } from 'react';
import TravelCard from './components/TravelCard';
import Filter from './components/Filter';
import AddTravelForm from './components/AddTravelForm';

const initialTravels = [
  { id: 1, country: 'France', title: 'Paris Escape', description: 'Eiffel Tower and romance', likes: 5 },
  { id: 2, country: 'Italy', title: 'Rome Discovery', description: 'Colosseum and pasta', likes: 3 },
  { id: 3, country: 'Japan', title: 'Tokyo Nights', description: 'Neon lights and sushi', likes: 7 },
];

function App() {
  const [travels, setTravels] = useState(initialTravels);
  const [selectedCountry, setSelectedCountry] = useState('');

  const handleLike = (id) => {
    setTravels(prevTravels =>
      prevTravels.map(travel =>
        travel.id === id ? { ...travel, likes: travel.likes + 1 } : travel
      )
    );
  };

  const handleAddTravel = (newTravel) => {
    setTravels([...travels, newTravel]);
  };

  const countries = [...new Set(travels.map(travel => travel.country))];
  
  const filteredTravels = selectedCountry
    ? travels.filter(travel => travel.country === selectedCountry)
    : travels;

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1 style={{ color: '#2c7da0' }}>🌍 Travel Catalog</h1>
      <AddTravelForm onAddTravel={handleAddTravel} />
      <Filter 
        countries={countries}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredTravels.map(travel => (
          <TravelCard
            key={travel.id}
            id={travel.id}
            country={travel.country}
            title={travel.title}
            description={travel.description}
            likes={travel.likes}
            onLike={handleLike}
          />
        ))}
      </div>
    </div>
  );
}

export default App;