import { Router } from 'express';
import prisma from '../lib/prisma';

const router = Router();

router.post('/login', async (req, res) => {
  const { recruiterId } = req.body || {};
  const recruiter = await prisma.recruiter.findUnique({ where: { id: recruiterId } });
  if (!recruiter) return res.status(400).json({ error: 'Invalid recruiterId' });
  const token = `mock-token-${recruiter.id}`;
  res.json({ recruiter, accessToken: token });
});

router.post('/logout', (_req, res) => {
  res.status(200).json({ message: 'Logged out' });
});

export default router;
