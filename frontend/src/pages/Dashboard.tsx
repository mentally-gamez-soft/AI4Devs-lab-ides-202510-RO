import React from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import ApplicantForm from '../components/ApplicantForm';

const Grid = styled.div`display:grid;grid-template-columns:1fr;gap:16px;@media(min-width:1000px){grid-template-columns:1.1fr 1fr;}`;
const Card = styled.div`background:var(--card);border:1px solid #1f2937;padding:16px;border-radius:12px;`;
const Table = styled.table`width:100%;border-collapse:collapse;`; 
const Th = styled.th`text-align:left;font-size:12px;color:var(--muted);border-bottom:1px solid #1f2937;padding:8px;`;
const Td = styled.td`padding:10px 8px;border-bottom:1px solid #1f2937;`;
const Pager = styled.div`display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:8px;`;
const Btn = styled.button`padding:6px 10px;border-radius:6px;background:#334155;color:white;border:none;cursor:pointer;&:disabled{opacity:.5;cursor:not-allowed}`;

export default function Dashboard() {
  const { recruiter } = useAuth();
  const { applicants, page, limit, total, loading, fetchApplicants } = useData();
  const [localPage, setLocalPage] = React.useState(1);
  React.useEffect(() => { fetchApplicants(recruiter!.id, localPage, limit); }, [recruiter, localPage, limit, fetchApplicants]);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const pageItems = applicants;

  return (
    <div>
      <h2 style={{marginTop:0}}>Recruiter Dashboard</h2>
      <p style={{marginTop:4,color:'var(--muted)'}}>Welcome {recruiter!.firstName} {recruiter!.lastName}</p>
      <Grid>
        <Card>
          <h3 style={{marginTop:0}}>Your Applicants ({total})</h3>
          <Table>
            <thead>
              <tr>
                <Th>First Name</Th>
                <Th>Last Name</Th>
                <Th>Role</Th>
                <Th>Seniority</Th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map(a => (
                <tr key={a.id}>
                  <Td>{a.firstName}</Td>
                  <Td>{a.lastName}</Td>
                  <Td>{a.role}</Td>
                  <Td>{a.seniorityLevel}</Td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr><Td colSpan={4} style={{color:'var(--muted)'}}>{loading ? 'Loading…' : 'No applicants yet.'}</Td></tr>
              )}
            </tbody>
          </Table>
          <Pager>
            <Btn onClick={()=>setLocalPage(p=>Math.max(1,p-1))} disabled={localPage===1 || loading}>Prev</Btn>
            <span style={{fontSize:12,color:'var(--muted)'}}>Page {localPage} / {totalPages}</span>
            <Btn onClick={()=>setLocalPage(p=>Math.min(totalPages,p+1))} disabled={localPage===totalPages || loading}>Next</Btn>
          </Pager>
        </Card>
        <ApplicantForm />
      </Grid>
    </div>
  );
}
