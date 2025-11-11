import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import recruitersRouter from './routes/recruiters';
import authRouter from './routes/auth';
import jobsRouter from './routes/jobs';
import applicantsRouter from './routes/applicants';

dotenv.config();

export const app = express();
app.use(express.json());

// Health
app.get('/', (_req, res) => {
  res.status(200).send('Hello World!');
});

// Routers
app.use('/recruiters', recruitersRouter);
app.use('/auth', authRouter);
app.use('/jobs', jobsRouter);
app.use('/applicants', applicantsRouter);

// Error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3010;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}
