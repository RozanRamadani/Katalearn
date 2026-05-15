import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { currentStudent, currentInstructor } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: 'student' | 'instructor') => Promise<void>;
  logout: () => void;
  switchRole: (role: 'student' | 'instructor') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (_email: string, _password: string) => {
    // Mock login - default to student
    setUser(currentStudent);
  };

  const register = async (_name: string, _email: string, _password: string, role: 'student' | 'instructor') => {
    if (role === 'instructor') {
      setUser(currentInstructor);
    } else {
      setUser(currentStudent);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role: 'student' | 'instructor') => {
    if (role === 'instructor') {
      setUser(currentInstructor);
    } else {
      setUser(currentStudent);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
