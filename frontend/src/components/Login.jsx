import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: 'linear-gradient(135deg, #4f46e5 0%, #10b981 100%)'
    }}>
      <div className="card" style={{ 
        width: '100%', 
        maxWidth: '400px', 
        textAlign: 'center',
        padding: '3rem 2rem'
      }}>
        <h1 style={{ color: '#4f46e5', marginBottom: '0.5rem' }}>ReViews</h1>
        <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Comparte tus experiencias con el mundo</p>
        
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <GoogleLogin
            onSuccess={login}
            onError={() => {
              console.log('Login Failed');
            }}
            theme="filled_blue"
            shape="pill"
            size="large"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
