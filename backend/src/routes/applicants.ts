import { Router } from 'express';
import prisma from '../lib/prisma';
import { requireAuth } from '../middleware/auth';
import { newApplicantSchema } from '../validation/schemas';

const router = Router();

// GET /applicants?recruiterId=...&page=1&limit=10
router.get('/', requireAuth, async (req, res) => {
  const recruiterId = req.query.recruiterId as string | undefined;
  const page = Math.max(1, parseInt((req.query.page as string) || '1', 10));
  const limit = Math.max(1, Math.min(100, parseInt((req.query.limit as string) || '10', 10)));
  const where = recruiterId ? { recruiterId } : {};
  const [total, items] = await Promise.all([
    prisma.applicant.count({ where }),
    prisma.applicant.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);
  res.json({ items, page, limit, total });
});

// POST /applicants
router.post('/', requireAuth, async (req, res) => {
  const parse = newApplicantSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: 'ValidationError', details: parse.error.flatten() });
  }
  const created = await prisma.applicant.create({ data: parse.data });
  res.status(201).json(created);
});

// GET /applicants/search-helper?field=studies|diplomas|workExperiences&query=foo
router.get('/search-helper', async (req, res) => {
  const field = req.query.field as 'studies' | 'diplomas' | 'workExperiences' | undefined;
  const query = (req.query.query as string) || undefined;
  if (!field) return res.status(400).json({ error: 'field query param is required' });

  // For array fields, fetch and flatten; apply substring filter in-memory
  const rows = await prisma.applicant.findMany({
    select: { [field]: true } as any,
    take: 500,
  });
  const set = new Set<string>();
  for (const r of rows) {
    const arr = (r as any)[field] as string[] | null;
    if (Array.isArray(arr)) {
      for (const v of arr) {
        if (!query || v.toLowerCase().includes(query.toLowerCase())) set.add(v);
      }
    }
  }
  res.json(Array.from(set).slice(0, 25));
});

export default router;
