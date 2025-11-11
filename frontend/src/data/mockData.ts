import { Applicant, JobPosition, Recruiter } from '../types';

export const recruiters: Recruiter[] = [
  { id: 'r1', firstName: 'Alex', lastName: 'Garcia' },
  { id: 'r2', firstName: 'Sofia', lastName: 'Martinez' },
  { id: 'r3', firstName: 'Liam', lastName: 'Nguyen' },
];

export const jobPositions: JobPosition[] = [
  {
    id: 'j1',
    title: 'Senior Full Stack Engineer',
    description:
      'Own end-to-end features across a modern React + Node.js stack. Champion quality and developer experience.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'CI/CD'],
  },
  {
    id: 'j2',
    title: 'Data Engineer',
    description:
      'Build reliable data pipelines and analytics foundations. Collaborate with ML teams for model serving.',
    technologies: ['Python', 'Airflow', 'Spark', 'AWS', 'DBT'],
  },
  {
    id: 'j3',
    title: 'DevOps Engineer',
    description:
      'Scale infrastructure and automate everything. Observability and reliability are your north stars.',
    technologies: ['Kubernetes', 'Terraform', 'Grafana', 'Prometheus', 'Azure'],
  },
];

export const initialApplicants: Applicant[] = [
  {
    id: 'a1',
    recruiterId: 'r1',
    firstName: 'Maya',
    lastName: 'Lopez',
    email: 'maya.lopez@example.com',
    phone: '+34 600 111 222',
    role: 'Frontend Engineer',
    seniorityLevel: 'Mid-Level',
    postalAddress: 'Calle Mayor 10, Madrid',
    studies: 'Computer Science',
    diplomas: 'BSc Computer Science',
    workExperiences: '3 years React at Acme Corp',
  },
  {
    id: 'a2',
    recruiterId: 'r2',
    firstName: 'Jon',
    lastName: 'Mendez',
    email: 'jon.mendez@example.com',
    phone: '+34 600 333 444',
    role: 'Data Engineer',
    seniorityLevel: 'Senior',
    postalAddress: 'Gran Via 5, Madrid',
    studies: 'Data Engineering',
    diplomas: 'MSc Data Engineering',
    workExperiences: '5 years ETL and warehousing',
  },
  {
    id: 'a3',
    recruiterId: 'r1',
    firstName: 'Sara',
    lastName: 'Kim',
    email: 'sara.kim@example.com',
    phone: '+33 700 555 666',
    role: 'DevOps Engineer',
    seniorityLevel: 'Junior',
    postalAddress: '10 Rue de Rivoli, Paris',
    studies: 'Software Engineering',
    diplomas: 'BEng Software Engineering',
    workExperiences: 'Internship K8s automation',
  },
];
