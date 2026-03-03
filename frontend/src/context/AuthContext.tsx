import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

interface AuthContextType {
  token: string | null;
  user: string | null;
  login: (requestToken: string) => Promise<void>;
  logout: () => void;
  getLoginUrl: () => Promise<string>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('access_token'));
  const [user, setUser] = useState<string | null>(localStorage.getItem('user'));

  const login = async (requestToken: string) => {
    const { data } = await authApi.createSession(requestToken);
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user', data.user);
    setToken(data.access_token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const getLoginUrl = async () => {
    const { data } = await authApi.getLoginUrl();
    return data.loginUrl;
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, getLoginUrl }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
