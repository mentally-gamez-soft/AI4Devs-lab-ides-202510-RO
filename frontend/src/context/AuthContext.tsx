import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Recruiter } from '../types';
import { apiGetRecruiters, apiLogin, apiLogout, hydrateToken } from '../services/api';

interface AuthContextValue {
  recruiter: Recruiter | null;
  login: (id: string) => Promise<void>;
  logout: () => Promise<void>;
  allRecruiters: Recruiter[];
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [recruiter, setRecruiter] = useState<Recruiter | null>(null);
  const [allRecruiters, setAllRecruiters] = useState<Recruiter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hydrate token and fetch recruiters
    hydrateToken();
    apiGetRecruiters()
      .then(setAllRecruiters)
      .catch(() => setAllRecruiters([]))
      .finally(() => setLoading(false));
  }, []);

  const login = async (id: string) => {
    const rec = await apiLogin(id);
    setRecruiter(rec);
  };
  const logout = async () => {
    await apiLogout();
    setRecruiter(null);
  };
  return (
    <AuthContext.Provider value={{ recruiter, login, logout, allRecruiters, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
