import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface UserContextType {
  user: User;
  login: () => void;
  logout: () => void;
  upgradeToPro: () => void;
  downgradeToFree: () => void;
  useCredit: () => boolean;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

const initialUser: User = {
  isLoggedIn: false,
  plan: 'free',
  credits: 5,
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    try {
      const storedUser = localStorage.getItem('autoPhotoIAUser');
      return storedUser ? JSON.parse(storedUser) : initialUser;
    } catch (error) {
      return initialUser;
    }
  });

  useEffect(() => {
    localStorage.setItem('autoPhotoIAUser', JSON.stringify(user));
  }, [user]);

  const login = () => setUser(prev => ({ ...prev, isLoggedIn: true }));
  const logout = () => setUser(initialUser);

  const upgradeToPro = () => setUser(prev => ({ ...prev, plan: 'pro', credits: 999 }));
  const downgradeToFree = () => setUser(prev => ({ ...prev, plan: 'free', credits: 5 }));

  const useCredit = () => {
    if (user.plan === 'pro') return true;
    if (user.credits > 0) {
      setUser(prev => ({ ...prev, credits: prev.credits - 1 }));
      return true;
    }
    return false;
  };

  return (
    <UserContext.Provider value={{ user, login, logout, upgradeToPro, downgradeToFree, useCredit }}>
      {children}
    </UserContext.Provider>
  );
};