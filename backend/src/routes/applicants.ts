import { Router } from 'express';
import { addApplicant, distinctValues, filterApplicants, paginate } from '../data/store';
import { requireAuth } from '../middleware/auth';
import { newApplicantSchema } from '../validation/schemas';

const router = Router();

// GET /applicants?recruiterId=...&page=1&limit=10
router.get('/', requireAuth, (req, res) => {
  const recruiterId = req.query.recruiterId as string | undefined;
  const page = Math.max(1, parseInt((req.query.page as string) || '1', 10));
  const limit = Math.max(1, Math.min(100, parseInt((req.query.limit as string) || '10', 10)));
  const list = filterApplicants(recruiterId);
  const total = list.length;
  const items = paginate(list, page, limit);
  res.json({ items, page, limit, total });
});

// POST /applicants
router.post('/', requireAuth, (req, res) => {
  const parse = newApplicantSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: 'ValidationError', details: parse.error.flatten() });
  }
  const created = addApplicant(parse.data);
  res.status(201).json(created);
});

// GET /applicants/search-helper?field=studies|diplomas|workExperiences&query=foo
router.get('/search-helper', (req, res) => {
  const field = req.query.field as 'studies' | 'diplomas' | 'workExperiences' | undefined;
  const query = (req.query.query as string) || undefined;
  if (!field) return res.status(400).json({ error: 'field query param is required' });
  const values = distinctValues(field, query);
  res.json(values);
});

export default router;
