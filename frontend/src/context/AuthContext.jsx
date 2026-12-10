import { useEffect, useState, useCallback } from 'react';
import { AuthContext } from './authContextObject';
import { decodeJwtPayload, TOKEN_STORAGE_KEY } from '../utils/jwt';

function getInitialAuthState() {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (!token) return { token: null, user: null };
  const user = decodeJwtPayload(token);
  if (!user) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    return { token: null, user: null };
  }
  return { token, user };
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getInitialAuthState);

  const loginWithToken = useCallback((token) => {
    const decoded = decodeJwtPayload(token);
    if (!decoded) {
      throw new Error('Received invalid authentication token');
    }
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    setAuth({ token, user: decoded });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setAuth({ token: null, user: null });
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener('nutrify:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('nutrify:unauthorized', handleUnauthorized);
  }, [logout]);

  const value = {
    token: auth.token,
    user: auth.user,
    isAuthenticated: Boolean(auth.token && auth.user),
    isAdmin: auth.user?.role === 'admin',
    loginWithToken,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
