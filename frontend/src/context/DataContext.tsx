import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { Applicant, ApplicantInput } from '../types';
import { initialApplicants } from '../data/mockData';

interface DataContextValue {
  applicants: Applicant[];
  addApplicant: (input: ApplicantInput) => Applicant;
  getApplicantsByRecruiter: (recruiterId: string) => Applicant[];
  suggestionValues: {
    studies: string[];
    diplomas: string[];
    workExperiences: string[];
  };
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [applicants, setApplicants] = useState<Applicant[]>(initialApplicants);

  const addApplicant = (input: ApplicantInput): Applicant => {
    const id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    const newApplicant: Applicant = { ...input, id };
    setApplicants(prev => [...prev, newApplicant]);
    return newApplicant;
  };

  const getApplicantsByRecruiter = (recruiterId: string) => applicants.filter(a => a.recruiterId === recruiterId);

  const suggestionValues = useMemo(() => {
    const unique = (arr: (string | undefined)[]) => Array.from(new Set(arr.filter(Boolean))) as string[];
    return {
      studies: unique(applicants.map(a => a.studies)),
      diplomas: unique(applicants.map(a => a.diplomas)),
      workExperiences: unique(applicants.map(a => a.workExperiences)),
    };
  }, [applicants]);

  return (
    <DataContext.Provider value={{ applicants, addApplicant, getApplicantsByRecruiter, suggestionValues }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
