import request from 'supertest';
import { app } from '../index';

describe('Recruiters & Jobs', () => {
  it('GET /recruiters returns list', async () => {
    const res = await request(app).get('/recruiters');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /jobs returns list', async () => {
    const res = await request(app).get('/jobs');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('Auth', () => {
  it('POST /auth/login returns token for valid recruiter', async () => {
    const res = await request(app).post('/auth/login').send({ recruiterId: 'r1' });
    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeTruthy();
  });
});

describe('Applicants', () => {
  const token = 'Bearer test-token';

  it('GET /applicants requires auth', async () => {
    const res = await request(app).get('/applicants');
    expect(res.status).toBe(401);
  });

  it('GET /applicants returns paginated list when authed', async () => {
    const res = await request(app).get('/applicants').set('Authorization', token).query({ page: 1, limit: 2 });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('items');
    expect(res.body).toHaveProperty('total');
    expect(res.body.items.length).toBeLessThanOrEqual(2);
  });

  it('POST /applicants validates body', async () => {
    const bad = await request(app).post('/applicants').set('Authorization', token).send({});
    expect(bad.status).toBe(400);

    const good = await request(app)
      .post('/applicants')
      .set('Authorization', token)
      .send({
        recruiterId: 'r1',
        firstName: 'Test',
        lastName: 'User',
        email: 'test.user@example.com',
        phone: '+1 555 000 1111',
        role: 'QA',
        seniorityLevel: 'Junior',
        studies: ['Computer Science'],
        diplomas: 'BSc Computer Science',
        workExperiences: ['1 year QA'],
      });
    expect(good.status).toBe(201);
    expect(good.body).toHaveProperty('id');
    expect(Array.isArray(good.body.studies)).toBe(true);
  });

  it('GET /applicants/search-helper returns values', async () => {
    const res = await request(app).get('/applicants/search-helper').query({ field: 'studies', query: 'Comp' });
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
