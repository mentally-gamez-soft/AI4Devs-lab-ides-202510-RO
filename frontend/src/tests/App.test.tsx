// Use automatic mocking then override each named export with a spy returning a resolved Promise.
// This pattern is more robust against ESM/CJS interop quirks than providing a factory object literal.
jest.mock('../services/api');

import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { AuthProvider } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';
import * as api from '../services/api';

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(api, 'hydrateToken').mockImplementation(() => null);
  jest.spyOn(api, 'apiGetRecruiters').mockResolvedValue([
    { id: 'r1', firstName: 'Alex', lastName: 'Garcia' },
    { id: 'r2', firstName: 'Sofia', lastName: 'Martinez' },
  ] as any);
  jest.spyOn(api, 'apiLogin').mockResolvedValue({ id: 'r1', firstName: 'Alex', lastName: 'Garcia' } as any);
  jest.spyOn(api, 'apiLogout').mockResolvedValue(undefined as any);
  jest.spyOn(api, 'apiGetJobs').mockResolvedValue([
    { id: 'j1', title: 'Full Stack', description: 'Build features', technologies: ['React'] },
  ] as any);
  jest.spyOn(api, 'apiGetApplicants').mockResolvedValue({ items: [], page: 1, limit: 5, total: 0 } as any);
  jest.spyOn(api, 'apiCreateApplicant').mockResolvedValue({ id: 'a1', recruiterId: 'r1', firstName: 'A', lastName: 'B', email: 'a@b.com', phone: '1234567', role: 'QA', seniorityLevel: 'Junior' } as any);
  jest.spyOn(api, 'apiSearchHelper').mockResolvedValue([] as any);
});
test('sanity: api mocks return promises', () => {
  expect(typeof api.apiGetJobs).toBe('function');
  const jobsPromise = (api.apiGetJobs as jest.Mock)();
  expect(typeof jobsPromise?.then).toBe('function');
  const recruitersPromise = (api.apiGetRecruiters as jest.Mock)();
  expect(typeof recruitersPromise?.then).toBe('function');
});

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <AuthProvider>
      <DataProvider>{ui}</DataProvider>
    </AuthProvider>
  );
}

test('landing page renders job positions', async () => {
  renderWithProviders(<App />);
  // Wait for job heading to appear after async effect
  expect(await screen.findByText(/Job Positions/i)).toBeInTheDocument();
});

test('can login and see dashboard button', async () => {
  renderWithProviders(<App />);
  const select = await screen.findByLabelText(/Select Recruiter/i);
  // Wait for recruiters to load and option to appear before selecting
  await screen.findByText(/Alex\s+Garcia/i);
  await userEvent.selectOptions(select, ['r1']);
  const loginButton = screen.getByRole('button', { name: /login/i });
  await userEvent.click(loginButton);
  // Ensure API was called with the selected recruiter id
  expect((api.apiLogin as jest.Mock)).toHaveBeenCalledWith('r1');
  // After login, the header should show the identity and a Dashboard link
  expect(
    await screen.findByText(/Logged in as Alex\s+Garcia/i)
  ).toBeInTheDocument();
  expect(
    await screen.findByRole('link', { name: /dashboard/i })
  ).toBeInTheDocument();
});
