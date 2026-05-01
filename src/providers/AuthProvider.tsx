/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import toast from 'react-hot-toast';

interface User {
  name: string;
  email: string;
  photoURL: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, photoURL: string) => Promise<void>;
  logout: () => void;
  updateProfile: (name: string, photoURL: string) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('skill_sphere_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      const foundUser = registeredUsers.find((u: any) => u.email === email);

      if (foundUser) {
          const userData = { name: foundUser.name, email: foundUser.email, photoURL: foundUser.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + foundUser.name };
          setUser(userData);
          localStorage.setItem('skill_sphere_user', JSON.stringify(userData));
          toast.success('Welcome back!');
      } else if (email === 'demo@example.com') {
          const demoUser = { name: 'Demo User', email: 'demo@example.com', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo' };
          setUser(demoUser);
          localStorage.setItem('skill_sphere_user', JSON.stringify(demoUser));
          toast.success('Welcome back!');
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, _password: string, photoURL: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      if (registeredUsers.some((u: any) => u.email === email)) {
        throw new Error('Email already registered');
      }

      const newUser = { name, email, photoURL: photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + name };
      registeredUsers.push(newUser);
      localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
      
      toast.success('Registration successful! Please login.');
    } catch (error: any) {
      toast.error(error.message || 'Registration failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('skill_sphere_user');
    toast.success('Logged out successfully');
  };

  const updateProfile = async (name: string, photoURL: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      if (!user) return;

      const updatedUser = { ...user, name, photoURL };
      setUser(updatedUser);
      localStorage.setItem('skill_sphere_user', JSON.stringify(updatedUser));
      
      // Also update in registered users for persistence
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      const index = registeredUsers.findIndex((u: any) => u.email === user.email);
      if (index !== -1) {
        registeredUsers[index] = { ...registeredUsers[index], name, photoURL };
        localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
      }

      toast.success('Profile updated!');
    } catch (error: any) {
      toast.error('Update failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
