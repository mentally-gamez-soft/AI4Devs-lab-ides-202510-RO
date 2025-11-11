import { Router } from 'express';
import { recruiters } from '../data/store';

const router = Router();

router.get('/', (_req, res) => {
  res.json(recruiters);
});

export default router;
