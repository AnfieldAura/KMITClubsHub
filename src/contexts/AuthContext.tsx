import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SafeUser } from '@/services/mockApi';

interface AuthContextType {
  user: SafeUser | null;
  login: (user: SafeUser) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<SafeUser | null>(() => {
    // Check if user data exists in localStorage
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      return null;
    }

    const parsedUser = JSON.parse(savedUser);
    return {
      ...parsedUser,
      userType: parsedUser.userType === 'student' ? 'member' : parsedUser.userType,
    };
  });

  const login = (userData: SafeUser) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
