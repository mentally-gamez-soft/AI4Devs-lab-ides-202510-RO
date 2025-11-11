import React from 'react';
import styled from 'styled-components';
import { JobPosition } from '../types';

const Card = styled.div`
  background: var(--card); border: 1px solid #1f2937; padding: 16px; border-radius: 12px; display: flex; flex-direction: column; gap: 8px; transition: border-color .15s, transform .15s; cursor: default;
  &:hover { border-color: var(--primary); transform: translateY(-2px); }
`;
const Title = styled.h3`margin:0;font-size:1.05rem;`;
const TechWrap = styled.div`display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;`;
const Pill = styled.span`background:#1e293b;color:var(--muted);font-size:12px;padding:4px 8px;border-radius:16px;`; 
const Desc = styled.p`margin:0;font-size:0.85rem;line-height:1.3;color:var(--muted);`;

export default function JobPositionCard({ position }: { position: JobPosition }) {
  return (
    <Card aria-label={`Job Position ${position.title}`}> 
      <Title>{position.title}</Title>
      <Desc>{position.description}</Desc>
      <TechWrap>
        {position.technologies.map(t => <Pill key={t}>{t}</Pill>)}
      </TechWrap>
    </Card>
  );
}
