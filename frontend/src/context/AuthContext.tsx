import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Recruiter } from '../types';
import { recruiters } from '../data/mockData';

interface AuthContextValue {
  recruiter: Recruiter | null;
  login: (id: string) => void;
  logout: () => void;
  allRecruiters: Recruiter[];
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [recruiter, setRecruiter] = useState<Recruiter | null>(null);
  const login = (id: string) => {
    const found = recruiters.find(r => r.id === id) || null;
    setRecruiter(found);
  };
  const logout = () => setRecruiter(null);
  return (
    <AuthContext.Provider value={{ recruiter, login, logout, allRecruiters: recruiters }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
