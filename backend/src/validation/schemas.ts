import { z } from 'zod';

// Accept a single string, array of strings, or nothing; always produce string[]
const stringOrArrayToArray = z
  .union([z.string(), z.array(z.string())])
  .optional()
  .transform((v) => {
    if (v === undefined) return [] as string[];
    if (Array.isArray(v)) return v.filter(Boolean);
    // allow comma-separated string as convenience
    return v
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  });

export const newApplicantSchema = z.object({
  recruiterId: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(7),
  role: z.string().min(1),
  seniorityLevel: z.enum(['Junior', 'Mid-Level', 'Senior']),
  postalAddress: z.string().optional(),
  studies: stringOrArrayToArray,
  diplomas: stringOrArrayToArray,
  workExperiences: stringOrArrayToArray,
});

export type NewApplicantBody = z.infer<typeof newApplicantSchema>;
