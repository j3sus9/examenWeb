import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { geocodeAddress } from '../services/geocoding';

// Component to update map center
const ChangeView = ({ center }) => {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
};

const MapComponent = ({ reviews }) => {
  const [center, setCenter] = useState([36.7212, -4.4217]); // Málaga
  const [searchAddress, setSearchAddress] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    const coords = await geocodeAddress(searchAddress);
    if (coords) {
      setCenter([coords.lat, coords.lon]);
    } else {
      alert('Dirección no encontrada');
    }
  };

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      <div style={{ 
        position: 'absolute', 
        top: '1rem', 
        right: '1rem', 
        zIndex: 1000, 
        backgroundColor: 'white', 
        padding: '0.5rem', 
        borderRadius: '0.5rem',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        gap: '0.5rem'
      }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            value={searchAddress} 
            onChange={(e) => setSearchAddress(e.target.value)} 
            placeholder="Buscar dirección..." 
            className="input-field"
            style={{ width: '200px', margin: 0 }}
          />
          <button type="submit" className="btn btn-primary">🔍</button>
        </form>
      </div>
      
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
        <ChangeView center={center} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {reviews.map(review => (
          <Marker key={review._id} position={[review.coordenadas.lat, review.coordenadas.lon]}>
            <Popup>
              <strong>{review.nombreEstablecimiento}</strong><br />
              {review.direccion}<br />
              Valoración: {review.valoracion}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
