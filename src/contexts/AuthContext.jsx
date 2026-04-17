import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const { loggedIn, userRole } = JSON.parse(saved);
      setIsLoggedIn(loggedIn);
      setRole(userRole);
    }
  }, []);

  const login = (userRole) => {
    setIsLoggedIn(true);
    setRole(userRole);
    localStorage.setItem('user', JSON.stringify({ loggedIn: true, userRole }));
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole('');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

