export type ID = string;

export interface Recruiter {
  id: ID;
  firstName: string;
  lastName: string;
}

export interface JobPosition {
  id: ID;
  title: string;
  description: string;
  technologies: string[];
}

export type Seniority = 'Junior' | 'Mid-Level' | 'Senior';

export interface Applicant {
  id: ID;
  recruiterId: ID;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  seniorityLevel: Seniority;
  postalAddress?: string;
  studies?: string;
  diplomas?: string;
  workExperiences?: string; // multiline text
}

export type ApplicantInput = Omit<Applicant, 'id'>;
