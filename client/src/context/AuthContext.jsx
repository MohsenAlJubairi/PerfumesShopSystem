import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('aljubairi_token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setAdmin(res.data.data);
          }
        } catch (err) {
          localStorage.removeItem('aljubairi_token');
          localStorage.removeItem('aljubairi_admin');
          setAdmin(null);
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    if (res.data.success) {
      localStorage.setItem('aljubairi_token', res.data.token);
      localStorage.setItem('aljubairi_admin', JSON.stringify(res.data.data));
      setAdmin(res.data.data);
      return res.data;
    }
  };

  const logout = () => {
    localStorage.removeItem('aljubairi_token');
    localStorage.removeItem('aljubairi_admin');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
};
