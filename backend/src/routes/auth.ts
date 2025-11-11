import { Router } from 'express';
import { recruiters } from '../data/store';

const router = Router();

router.post('/login', (req, res) => {
  const { recruiterId } = req.body || {};
  const recruiter = recruiters.find(r => r.id === recruiterId);
  if (!recruiter) return res.status(400).json({ error: 'Invalid recruiterId' });
  // Simulate token generation
  const token = `mock-token-${recruiter.id}`;
  res.json({ recruiter, accessToken: token });
});

router.post('/logout', (_req, res) => {
  res.status(200).json({ message: 'Logged out' });
});

export default router;
