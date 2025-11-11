import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import styled, { createGlobalStyle } from 'styled-components';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import { useAuth } from './context/AuthContext';

const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #0f172a; /* slate-900 */
    --card: #111827; /* gray-900 */
    --muted: #94a3b8; /* slate-400 */
    --text: #e5e7eb; /* gray-200 */
    --primary: #2563eb; /* blue-600 */
    --primary-700: #1d4ed8; /* blue-700 */
    --accent: #22c55e; /* green-500 */
    --danger: #ef4444; /* red-500 */
  }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; background: var(--bg); color: var(--text); }
  a { color: inherit; text-decoration: none; }
`;

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Nav = styled.header`
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 24px; border-bottom: 1px solid #1f2937; background: rgba(17,24,39,0.6);
  position: sticky; top: 0; backdrop-filter: blur(8px); z-index: 10;
`;

const Brand = styled(Link)`
  font-weight: 700; letter-spacing: 0.3px; font-size: 18px;
`;

const NavActions = styled.div`
  display: flex; gap: 12px; align-items: center;
`;

const NavButton = styled(Link)`
  padding: 8px 12px; border-radius: 8px; background: var(--primary); color: white; font-weight: 600;
  &:hover { background: var(--primary-700); }
`;

const LogoutBtn = styled.button`
  padding: 8px 12px; border-radius: 8px; background: #334155; color: white; font-weight: 600; border: none; cursor: pointer;
  &:hover { background: #475569; }
`;

const Content = styled.main`
  flex: 1; width: 100%; max-width: 1200px; margin: 0 auto; padding: 24px; 
`;

function AppShell() {
  const { recruiter, logout } = useAuth();
  return (
    <Shell>
      <Nav>
        <Brand to="/">ATS</Brand>
        <NavActions>
          {recruiter ? (
            <>
              <span style={{ color: 'var(--muted)', fontSize: 14 }}>Logged in as {recruiter.firstName} {recruiter.lastName}</span>
              <NavButton to="/dashboard">Dashboard</NavButton>
              <LogoutBtn onClick={logout}>Logout</LogoutBtn>
            </>
          ) : (
            <NavButton to="/">Login</NavButton>
          )}
        </NavActions>
      </Nav>
      <Content>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={recruiter ? <Dashboard /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Content>
    </Shell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <AppShell />
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar theme="dark" />
    </BrowserRouter>
  );
}
