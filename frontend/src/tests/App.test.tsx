import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { AuthProvider } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <AuthProvider>
      <DataProvider>{ui}</DataProvider>
    </AuthProvider>
  );
}

test('landing page renders job positions', () => {
  renderWithProviders(<App />);
  expect(screen.getByText(/Job Positions/i)).toBeInTheDocument();
});

test('can login and see dashboard button', () => {
  renderWithProviders(<App />);
  const select = screen.getByLabelText(/Select Recruiter/i);
  fireEvent.change(select, { target: { value: 'r1' } });
  // Use getAllByText to avoid multiple matches error and click the button element
  const loginButtons = screen.getAllByText(/Login/i);
  const button = loginButtons.find(el => el.tagName.toLowerCase() === 'button')!;
  fireEvent.click(button);
  const dashboards = screen.getAllByText(/Dashboard/i);
  expect(dashboards.length).toBeGreaterThan(0);
});
