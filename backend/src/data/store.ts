import { Applicant, JobPosition, Recruiter, NewApplicant } from '../models/types';

// Simple in-memory data store
const randomId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export const recruiters: Recruiter[] = [
  { id: 'r1', firstName: 'Alex', lastName: 'Garcia' },
  { id: 'r2', firstName: 'Sofia', lastName: 'Martinez' },
  { id: 'r3', firstName: 'Liam', lastName: 'Nguyen' },
];

export const jobs: JobPosition[] = [
  { id: 'j1', title: 'Senior Full Stack Engineer', description: 'Build and deliver high quality features across the stack.', technologies: ['React','TypeScript','Node.js','PostgreSQL','CI/CD'] },
  { id: 'j2', title: 'Data Engineer', description: 'Design data pipelines and analytics foundations.', technologies: ['Python','Airflow','Spark','AWS','DBT'] },
  { id: 'j3', title: 'DevOps Engineer', description: 'Own infrastructure automation and reliability.', technologies: ['Kubernetes','Terraform','Grafana','Prometheus','Azure'] },
];

export const applicants: Applicant[] = [
  { id: randomId(), recruiterId: 'r1', firstName: 'Maya', lastName: 'Lopez', email: 'maya.lopez@example.com', phone: '+34 600 111 222', role: 'Frontend Engineer', seniorityLevel: 'Mid-Level', postalAddress: 'Calle Mayor 10, Madrid', studies: 'Computer Science', diplomas: 'BSc Computer Science', workExperiences: '3 years React at Acme Corp' },
  { id: randomId(), recruiterId: 'r2', firstName: 'Jon', lastName: 'Mendez', email: 'jon.mendez@example.com', phone: '+34 600 333 444', role: 'Data Engineer', seniorityLevel: 'Senior', postalAddress: 'Gran Via 5, Madrid', studies: 'Data Engineering', diplomas: 'MSc Data Engineering', workExperiences: '5 years ETL and warehousing' },
  { id: randomId(), recruiterId: 'r1', firstName: 'Sara', lastName: 'Kim', email: 'sara.kim@example.com', phone: '+33 700 555 666', role: 'DevOps Engineer', seniorityLevel: 'Junior', postalAddress: '10 Rue de Rivoli, Paris', studies: 'Software Engineering', diplomas: 'BEng Software Engineering', workExperiences: 'Internship K8s automation' },
];

export function addApplicant(newApp: NewApplicant): Applicant {
  const created: Applicant = { ...newApp, id: randomId() };
  applicants.push(created);
  return created;
}

export function filterApplicants(recruiterId?: string) {
  return recruiterId ? applicants.filter(a => a.recruiterId === recruiterId) : applicants.slice();
}

export function paginate<T>(items: T[], page: number, limit: number) {
  const start = (page - 1) * limit;
  return items.slice(start, start + limit);
}

export function distinctValues(field: keyof Applicant, query?: string): string[] {
  const values = applicants.map(a => a[field]).filter(v => typeof v === 'string') as string[];
  const set = new Set(values.filter(v => !query || v.toLowerCase().includes(query.toLowerCase())));
  return Array.from(set).slice(0, 25);
}
