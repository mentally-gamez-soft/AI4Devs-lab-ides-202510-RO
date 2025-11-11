import { Applicant, ApplicantInput, JobPosition, Recruiter } from '../types';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';

let accessToken: string | null = null;

export function setToken(token: string | null) {
  accessToken = token;
  if (token) localStorage.setItem('ats_token', token); else localStorage.removeItem('ats_token');
}

export function hydrateToken() {
  accessToken = localStorage.getItem('ats_token');
  return accessToken;
}

function authHeaders(): HeadersInit {
  return accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail: any = null;
    try { detail = await res.json(); } catch { /* ignore */ }
    throw new Error(detail?.error || `API Error ${res.status}`);
  }
  return res.json();
}

export async function apiGetRecruiters(): Promise<Recruiter[]> {
  const res = await fetch(`${BASE_URL}/recruiters`);
  return handle<Recruiter[]>(res);
}

export async function apiLogin(recruiterId: string) {
  const res = await fetch(`${BASE_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recruiterId }) });
  const data = await handle<{ recruiter: Recruiter; accessToken: string }>(res);
  setToken(data.accessToken);
  return data.recruiter;
}

export async function apiLogout() {
  try { await fetch(`${BASE_URL}/auth/logout`, { method: 'POST' }); } catch { /* ignore */ }
  setToken(null);
}

export async function apiGetJobs(): Promise<JobPosition[]> {
  const res = await fetch(`${BASE_URL}/jobs`);
  return handle<JobPosition[]>(res);
}

export interface ApplicantsResponse { items: Applicant[]; page: number; limit: number; total: number; }
export async function apiGetApplicants(recruiterId: string, page: number, limit: number): Promise<ApplicantsResponse> {
  const params = new URLSearchParams({ recruiterId, page: String(page), limit: String(limit) });
  const res = await fetch(`${BASE_URL}/applicants?${params.toString()}`, { headers: { ...authHeaders() } });
  return handle<ApplicantsResponse>(res);
}

export async function apiCreateApplicant(input: ApplicantInput): Promise<Applicant> {
  const res = await fetch(`${BASE_URL}/applicants`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeaders() }, body: JSON.stringify(input) });
  return handle<Applicant>(res);
}

export async function apiSearchHelper(field: 'studies' | 'diplomas' | 'workExperiences', query: string): Promise<string[]> {
  const params = new URLSearchParams({ field, query });
  const res = await fetch(`${BASE_URL}/applicants/search-helper?${params.toString()}`);
  return handle<string[]>(res);
}
