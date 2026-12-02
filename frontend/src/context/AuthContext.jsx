import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('sse_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('sse_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me')
      .then(res => {
        setUser(res.data);
        localStorage.setItem('sse_user', JSON.stringify(res.data));
      })
      .catch(() => {
        localStorage.removeItem('sse_token');
        localStorage.removeItem('sse_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = (userData) => {
    localStorage.setItem('sse_token', userData.token);
    localStorage.setItem('sse_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('sse_token');
    localStorage.removeItem('sse_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
