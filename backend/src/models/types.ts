export interface Recruiter {
  id: string;
  firstName: string;
  lastName: string;
}

export interface JobPosition {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export type Seniority = 'Junior' | 'Mid-Level' | 'Senior';

export interface Applicant {
  id: string;
  recruiterId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  seniorityLevel: Seniority;
  postalAddress?: string;
  studies: string[];
  diplomas: string[];
  workExperiences: string[];
}

export type NewApplicant = Omit<Applicant, 'id'>;
