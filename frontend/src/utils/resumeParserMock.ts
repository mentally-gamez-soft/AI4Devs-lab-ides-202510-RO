import { ApplicantInput, Seniority } from '../types';

// Simulate resume parsing by returning a mocked set of fields after a short delay
export async function parseResumeMock(file: File): Promise<Partial<ApplicantInput>> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _ = file; // not actually reading
  function delay<T>(v: T, ms = 600) { return new Promise<T>(res => setTimeout(() => res(v), ms)); }
  const sample: Partial<ApplicantInput> = {
    firstName: 'Taylor',
    lastName: 'Jordan',
    email: 'taylor.jordan@example.com',
    phone: '+1 (555) 000-1234',
    role: 'Software Engineer',
    seniorityLevel: (['Junior','Mid-Level','Senior'] as Seniority[])[Math.floor(Math.random()*3)],
    postalAddress: '123 Main St, Anytown',
    studies: 'Computer Science',
    diplomas: 'BSc Computer Science',
    workExperiences: '2 years at Example Inc. Built UI components and APIs.'
  };
  return delay(sample);
}
