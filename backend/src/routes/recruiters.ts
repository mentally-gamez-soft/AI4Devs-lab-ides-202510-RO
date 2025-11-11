import { Router } from 'express';
import prisma from '../lib/prisma';

const router = Router();

router.get('/', async (_req, res) => {
  const list = await prisma.recruiter.findMany({ orderBy: [{ firstName: 'asc' }, { lastName: 'asc' }] });
  res.json(list);
});

export default router;
