import React, { useState } from 'react';
import { geocodeAddress } from '../services/geocoding';
import { uploadImages } from '../services/cloudinary';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const CreateReview = ({ onReviewAdded }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    nombreEstablecimiento: '',
    direccion: '',
    valoracion: 0,
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    try {
      // 1. Geocoding
      const coords = await geocodeAddress(formData.direccion);
      if (!coords) {
        setMessage({ type: 'error', text: 'No se pudo encontrar la dirección. Intenta ser más específico.' });
        setLoading(false);
        return;
      }

      // 2. Upload Images
      const imageUrls = await uploadImages(files);

      // 3. Prepare Data
      const reviewData = {
        ...formData,
        coordenadas: coords,
        imagenes: imageUrls,
        autorEmail: user.email,
        autorNombre: user.nombre,
        tokenOriginal: user.tokenOriginal,
        fechaEmisionToken: user.fechaEmisionToken,
        fechaCaducidadToken: user.fechaCaducidadToken
      };

      // 4. Send to Backend
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.post(`${apiUrl}/api/reviews`, reviewData);
      
      setMessage({ type: 'success', text: '¡Reseña creada con éxito!' });
      setFormData({ nombreEstablecimiento: '', direccion: '', valoracion: 0 });
      setFiles([]);
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000);
      
      if (onReviewAdded) onReviewAdded();
    } catch (error) {
      console.error('Error creando reseña:', error);
      setMessage({ type: 'error', text: 'Error al crear la reseña. Por favor intenta de nuevo.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>✍️ Crear Nueva Reseña</h3>
      
      {message && (
        <div style={{
          padding: '1rem',
          borderRadius: 'var(--radius)',
          marginBottom: '1rem',
          backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
          color: message.type === 'success' ? '#065f46' : '#991b1b',
          border: `1px solid ${message.type === 'success' ? '#34d399' : '#f87171'}`
        }}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">Nombre Establecimiento</label>
          <input 
            type="text" 
            name="nombreEstablecimiento" 
            value={formData.nombreEstablecimiento} 
            onChange={handleChange} 
            required 
            className="input-field"
            placeholder="Ej: Restaurante El Mirador"
          />
        </div>
        <div className="input-group">
          <label className="input-label">Dirección</label>
          <input 
            type="text" 
            name="direccion" 
            value={formData.direccion} 
            onChange={handleChange} 
            required 
            className="input-field"
            placeholder="Calle Larios, Málaga"
          />
        </div>
        <div className="input-group">
          <label className="input-label">Valoración</label>
          <select 
            name="valoracion" 
            value={formData.valoracion} 
            onChange={handleChange} 
            required 
            className="input-field"
          >
            <option value="0">0 - Muy malo</option>
            <option value="1">1 - Malo</option>
            <option value="2">2 - Regular</option>
            <option value="3">3 - Bueno</option>
            <option value="4">4 - Muy bueno</option>
            <option value="5">5 - Excelente</option>
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Imágenes</label>
          <input 
            type="file" 
            multiple 
            onChange={handleFileChange} 
            className="input-field"
            style={{ padding: '0.3rem' }}
          />
        </div>
        <button 
          type="submit" 
          disabled={loading} 
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '1rem' }}
        >
          {loading ? 'Enviando...' : 'Publicar Reseña'}
        </button>
      </form>
    </div>
  );
};

export default CreateReview;
