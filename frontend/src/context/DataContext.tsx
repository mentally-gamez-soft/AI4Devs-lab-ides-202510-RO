import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Applicant, ApplicantInput } from '../types';
import { apiCreateApplicant, apiGetApplicants, apiSearchHelper } from '../services/api';

interface DataContextValue {
  applicants: Applicant[];
  page: number;
  limit: number;
  total: number;
  loading: boolean;
  fetchApplicants: (recruiterId: string, page?: number, limit?: number) => Promise<void>;
  addApplicant: (input: ApplicantInput) => Promise<Applicant>;
  fetchSuggestions: (field: 'studies' | 'diplomas' | 'workExperiences', query: string) => Promise<string[]>;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchApplicants = async (recruiterId: string, p: number = page, l: number = limit) => {
    setLoading(true);
    try {
      const data = await apiGetApplicants(recruiterId, p, l);
      setApplicants(data.items);
      setPage(data.page);
      setLimit(data.limit);
      setTotal(data.total);
    } finally { setLoading(false); }
  };

  const addApplicant = async (input: ApplicantInput): Promise<Applicant> => {
    const created = await apiCreateApplicant(input);
    // Optimistic refresh: append if same recruiter page, or refetch later
    setApplicants(prev => [created, ...prev]);
    setTotal(t => t + 1);
    return created;
  };

  const fetchSuggestions = async (field: 'studies' | 'diplomas' | 'workExperiences', query: string) => {
    return apiSearchHelper(field, query);
  };

  return (
    <DataContext.Provider value={{ applicants, page, limit, total, loading, fetchApplicants, addApplicant, fetchSuggestions }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
