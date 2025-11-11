import React from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { apiGetJobs } from '../services/api';
import { JobPosition } from '../types';
import JobPositionCard from '../components/JobPositionCard';
import { useNavigate } from 'react-router-dom';

const Hero = styled.section`
  display: grid; gap: 16px; margin-bottom: 24px;
`;
const H1 = styled.h1`margin:0;font-size:1.8rem;`;
const Sub = styled.p`margin:0;color:var(--muted);`;
const CardGrid = styled.div`display:grid;grid-template-columns:repeat(1,minmax(0,1fr));gap:12px;@media(min-width:700px){grid-template-columns:repeat(2,1fr);}@media(min-width:1024px){grid-template-columns:repeat(3,1fr);}`;
const Bar = styled.div`display:flex;gap:12px;align-items:center;flex-wrap:wrap;`;
const Select = styled.select`padding:8px 10px;border-radius:8px;background:#0b1220;border:1px solid #334155;color:var(--text);`;
const Btn = styled.button`padding:10px 12px;border-radius:8px;background:var(--primary);color:white;border:none;font-weight:600;cursor:pointer;&:hover{background:var(--primary-700);}`;

export default function LandingPage() {
  const { recruiter, login, allRecruiters } = useAuth();
  const [selected, setSelected] = React.useState('');
  const [jobs, setJobs] = React.useState<JobPosition[]>([]);
  const navigate = useNavigate();

  React.useEffect(() => {
    apiGetJobs().then(setJobs as any).catch(() => setJobs([] as any));
  }, []);

  return (
    <div>
      <Hero>
        <H1>Application Tracking System</H1>
        <Sub>Sign in as a recruiter and explore open roles.</Sub>
        <Bar>
          {!recruiter ? (
            <>
              <Select aria-label="Select Recruiter" value={selected} onChange={(e) => setSelected(e.target.value)}>
                <option value="" disabled>Select a Recruiter…</option>
                {allRecruiters.map(r => (
                  <option key={r.id} value={r.id}>{r.firstName} {r.lastName}</option>
                ))}
              </Select>
              <Btn onClick={() => { if (selected) { login(selected); setSelected(''); } }}>Login</Btn>
            </>
          ) : (
            <Btn onClick={() => navigate('/dashboard')}>Go to Dashboard</Btn>
          )}
        </Bar>
      </Hero>

      <h2 style={{ margin: '0 0 12px 0' }}>Job Positions</h2>
      <CardGrid>
        {jobs.map(j => (<JobPositionCard key={j.id} position={j} />))}
      </CardGrid>
    </div>
  );
}
