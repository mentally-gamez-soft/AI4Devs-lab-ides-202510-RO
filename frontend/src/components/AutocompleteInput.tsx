import React, { useMemo, useRef, useState } from 'react';
import styled from 'styled-components';

const Wrap = styled.div`
  position: relative; width: 100%;
`;
const Input = styled.input`
  width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; background: #0b1220; color: var(--text);
  &:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(37,99,235,0.2); }
`;
const TextArea = styled.textarea`
  width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; background: #0b1220; color: var(--text); min-height: 96px; resize: vertical;
  &:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(37,99,235,0.2); }
`;
const List = styled.ul`
  position: absolute; left: 0; right: 0; top: calc(100% + 4px); background: #0b1220; border: 1px solid #1f2a3a; border-radius: 8px; list-style: none; margin: 0; padding: 6px; z-index: 20; max-height: 180px; overflow: auto;
`;
const Item = styled.li`
  padding: 8px 10px; border-radius: 6px; cursor: pointer; color: var(--muted);
  &:hover { background: #122034; color: var(--text); }
`;

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suggestions: string[];
  placeholder?: string;
  multiline?: boolean;
};

export default function AutocompleteInput({ label, value, onChange, suggestions, placeholder, multiline }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const filtered = useMemo(() => {
    const q = value?.toLowerCase().trim();
    if (!q) return suggestions.slice(0, 8);
    return suggestions.filter(s => s.toLowerCase().includes(q)).slice(0, 8);
  }, [value, suggestions]);

  return (
    <Wrap ref={ref}>
      <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>{label}</label>
      {multiline ? (
        <TextArea
          value={value}
          onChange={e => { onChange(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
        />
      ) : (
        <Input
          value={value}
          onChange={e => { onChange(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
        />
      )}
      {open && filtered.length > 0 && (
        <List role="listbox">
          {filtered.map((s, i) => (
            <Item key={`${s}-${i}`} onMouseDown={() => { onChange(s); setOpen(false); }}>
              {s}
            </Item>
          ))}
        </List>
      )}
    </Wrap>
  );
}
