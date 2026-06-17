import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await api.get('/auth/me/');
          setUser(response.data);
        } catch (error) {
          console.error("Failed to fetch user", error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/auth/login/', { email, password });
    localStorage.setItem('token', response.data.token);
    if (response.data.payout_processing?.cycles_credited > 0) {
      const me = await api.get('/auth/me/');
      setUser(me.data);
    } else {
      setUser(response.data.user);
    }
    return response.data;
  };

  const register = async (userData) => {
    const response = await api.post('/auth/register/', userData);
    return response.data;
  };

  const completeVerificationLogin = (token, user) => {
    localStorage.setItem('token', token);
    setUser(user);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout/');
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem('token');
    setUser(null);
  };

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const response = await api.get('/auth/me/');
      setUser(response.data);
      return response.data;
    } catch (error) {
      console.error('Failed to refresh user', error);
      return null;
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, loading, refreshUser, completeVerificationLogin }}
    >
      {children}
    </AuthContext.Provider>
  );
};
