import React, { useState } from 'react';

const ReviewList = ({ reviews }) => {
  const [selectedReview, setSelectedReview] = useState(null);

  return (
    <div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>📍 Últimas Reseñas</h3>
      <div className="grid-reviews">
        {reviews.map(review => (
          <div 
            key={review._id} 
            className="card"
            style={{ cursor: 'pointer', transition: 'transform 0.2s' }} 
            onClick={() => setSelectedReview(review)}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--primary-color)' }}>{review.nombreEstablecimiento}</h4>
              <span style={{ 
                backgroundColor: review.valoracion >= 4 ? '#d1fae5' : '#fee2e2', 
                color: review.valoracion >= 4 ? '#065f46' : '#991b1b',
                padding: '0.25rem 0.5rem', 
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>
                ★ {review.valoracion}
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 0.5rem 0' }}>
              📍 {review.direccion}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: '0 0 1rem 0', fontFamily: 'monospace' }}>
              🌐 {review.coordenadas.lon}, {review.coordenadas.lat}
            </p>
            {review.imagenes.length > 0 && (
              <div style={{ height: '150px', overflow: 'hidden', borderRadius: '0.375rem', marginBottom: '1rem' }}>
                <img src={review.imagenes[0]} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
            <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
              Por: {review.autorNombre}
            </div>
          </div>
        ))}
      </div>

      {selectedReview && (
        <div className="modal-overlay" onClick={() => setSelectedReview(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedReview(null)}>&times;</button>
            
            <h2 style={{ marginTop: 0, color: 'var(--primary-color)' }}>{selectedReview.nombreEstablecimiento}</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <p className="input-label">Autor</p>
                <p>{selectedReview.autorNombre}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{selectedReview.autorEmail}</p>
              </div>
              <div>
                <p className="input-label">Fechas Token</p>
                <p style={{ fontSize: '0.875rem' }}>Emisión: {new Date(selectedReview.fechaEmisionToken).toLocaleString()}</p>
                <p style={{ fontSize: '0.875rem' }}>Caducidad: {new Date(selectedReview.fechaCaducidadToken).toLocaleString()}</p>
              </div>
            </div>

            <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
              <p className="input-label">Token de Auditoría</p>
              <code style={{ display: 'block', wordBreak: 'break-all', fontSize: '0.75rem', color: '#ef4444' }}>
                {selectedReview.tokenOriginal}
              </code>
            </div>
            
            <p className="input-label">Galería de Imágenes</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.5rem' }}>
              {selectedReview.imagenes.map((img, idx) => (
                <img 
                  key={idx} 
                  src={img} 
                  alt={`Review ${idx}`} 
                  style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '0.375rem', cursor: 'pointer' }}
                  onClick={() => window.open(img, '_blank')}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewList;
