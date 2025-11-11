import { z } from 'zod';

export const newApplicantSchema = z.object({
  recruiterId: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(7),
  role: z.string().min(1),
  seniorityLevel: z.enum(['Junior', 'Mid-Level', 'Senior']),
  postalAddress: z.string().optional(),
  studies: z.string().optional(),
  diplomas: z.string().optional(),
  workExperiences: z.string().optional(),
});

export type NewApplicantBody = z.infer<typeof newApplicantSchema>;
