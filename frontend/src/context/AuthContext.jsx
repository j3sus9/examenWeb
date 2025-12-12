import React, { createContext, useState, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (credentialResponse) => {
    if (credentialResponse.credential) {
      const decoded = jwtDecode(credentialResponse.credential);
      const userData = {
        email: decoded.email,
        nombre: decoded.name,
        nbf: decoded.nbf,
        exp: decoded.exp,
        tokenOriginal: credentialResponse.credential,
        fechaEmisionToken: new Date(decoded.nbf * 1000).toISOString(),
        fechaCaducidadToken: new Date(decoded.exp * 1000).toISOString()
      };
      setUser(userData);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
