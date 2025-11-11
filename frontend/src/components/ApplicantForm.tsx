import React from 'react';
import styled from 'styled-components';
import { ApplicantInput, Seniority } from '../types';
import AutocompleteInput from './AutocompleteInput';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { parseResumeMock } from '../utils/resumeParserMock';
import { toast } from 'react-toastify';

const Card = styled.div`background:var(--card);border:1px solid #1f2937;padding:16px;border-radius:12px;`;
const Row = styled.div`display:grid;grid-template-columns:repeat(1,minmax(0,1fr));gap:12px;@media(min-width:700px){grid-template-columns:repeat(2,1fr);}`;
const Field = styled.div`display:flex;flex-direction:column;gap:6px;`;
const Label = styled.label`font-size:12px;color:var(--muted);`;
const Input = styled.input`padding:10px 12px;border-radius:8px;border:1px solid #334155;background:#0b1220;color:var(--text);&:focus{outline:none;border-color:var(--primary);box-shadow:0 0 0 3px rgba(37,99,235,0.2);}`;
const Select = styled.select`padding:10px 12px;border-radius:8px;border:1px solid #334155;background:#0b1220;color:var(--text);`;
const TextArea = styled.textarea`padding:10px 12px;border-radius:8px;border:1px solid #334155;background:#0b1220;color:var(--text);min-height:96px;`;
const Actions = styled.div`display:flex;gap:10px;justify-content:flex-end;margin-top:12px;`;
const Btn = styled.button`padding:10px 12px;border-radius:8px;background:var(--primary);color:white;border:none;font-weight:600;cursor:pointer;&:hover{background:var(--primary-700);}`;
const GhostBtn = styled.label`padding:10px 12px;border-radius:8px;background:#334155;color:white;font-weight:600;cursor:pointer;`;
const Error = styled.div`color:var(--danger);font-size:12px;`;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /[+()\-\s\d]{7,}/;

export default function ApplicantForm() {
  const { addApplicant, fetchSuggestions } = useData();
  const { recruiter } = useAuth();
  const [busy, setBusy] = React.useState(false);
  const [values, setValues] = React.useState<ApplicantInput>({
    recruiterId: recruiter!.id,
    firstName: '', lastName: '', email: '', phone: '', role: '', seniorityLevel: 'Junior', postalAddress: '', studies: '', diplomas: '', workExperiences: '',
  });
  const [errors, setErrors] = React.useState<Record<string,string>>({});
  const [studySuggestions, setStudySuggestions] = React.useState<string[]>([]);
  const [diplomaSuggestions, setDiplomaSuggestions] = React.useState<string[]>([]);
  const [workSuggestions, setWorkSuggestions] = React.useState<string[]>([]);

  const updateSuggestions = (field: 'studies'|'diplomas'|'workExperiences', query: string) => {
    fetchSuggestions(field, query).then(values => {
      if (field === 'studies') setStudySuggestions(values);
      else if (field === 'diplomas') setDiplomaSuggestions(values);
      else setWorkSuggestions(values);
    }).catch(()=>{/* ignore */});
  };

  const set = (k: keyof ApplicantInput, v: any) => setValues(prev => ({ ...prev, [k]: v }));

  const validate = () => {
    const e: Record<string,string> = {};
    if (!values.firstName?.trim()) e.firstName = 'First name is required';
    if (!values.lastName?.trim()) e.lastName = 'Last name is required';
    if (!emailRegex.test(values.email)) e.email = 'Valid email is required';
    if (!phoneRegex.test(values.phone)) e.phone = 'Valid phone is required';
    if (!values.role?.trim()) e.role = 'Role is required';
    if (!values.seniorityLevel) e.seniorityLevel = 'Seniority is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) { toast.error('Please fix validation errors'); return; }
    const created = await addApplicant(values);
    toast.success(`Applicant ${created.firstName} ${created.lastName} added`);
    // reset except recruiter
    setValues(v => ({ ...v, firstName: '', lastName: '', email: '', phone: '', role: '', seniorityLevel: 'Junior', postalAddress: '', studies: '', diplomas: '', workExperiences: '' }));
    setErrors({});
  };

  const onFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      const parsed = await parseResumeMock(file);
      setValues(prev => ({ ...prev, ...parsed }));
      toast.info('Resume parsed and form pre-filled (simulated)');
    } finally { setBusy(false); }
  };

  return (
    <Card>
      <h3 style={{marginTop:0}}>New Applicant</h3>
      <form onSubmit={onSubmit} noValidate>
        <Row>
          <Field>
            <Label>First Name *</Label>
            <Input value={values.firstName} onChange={e=>set('firstName', e.target.value)} />
            {errors.firstName && <Error>{errors.firstName}</Error>}
          </Field>
          <Field>
            <Label>Last Name *</Label>
            <Input value={values.lastName} onChange={e=>set('lastName', e.target.value)} />
            {errors.lastName && <Error>{errors.lastName}</Error>}
          </Field>
          <Field>
            <Label>Email *</Label>
            <Input type="email" value={values.email} onChange={e=>set('email', e.target.value)} />
            {errors.email && <Error>{errors.email}</Error>}
          </Field>
          <Field>
            <Label>Phone *</Label>
            <Input value={values.phone} onChange={e=>set('phone', e.target.value)} />
            {errors.phone && <Error>{errors.phone}</Error>}
          </Field>
          <Field>
            <Label>Role *</Label>
            <Input value={values.role} onChange={e=>set('role', e.target.value)} />
            {errors.role && <Error>{errors.role}</Error>}
          </Field>
          <Field>
            <Label>Seniority Level *</Label>
            <Select value={values.seniorityLevel} onChange={e=>set('seniorityLevel', e.target.value as Seniority)}>
              <option value="Junior">Junior</option>
              <option value="Mid-Level">Mid-Level</option>
              <option value="Senior">Senior</option>
            </Select>
            {errors.seniorityLevel && <Error>{errors.seniorityLevel}</Error>}
          </Field>
          <Field>
            <Label>Postal Address</Label>
            <TextArea value={values.postalAddress} onChange={e=>set('postalAddress', e.target.value)} />
          </Field>
          <Field>
            <AutocompleteInput label="Studies" value={values.studies || ''} onChange={v=>{ set('studies', v); updateSuggestions('studies', v); }} suggestions={studySuggestions} placeholder="e.g., Computer Science" />
          </Field>
          <Field>
            <AutocompleteInput label="Diplomas" value={values.diplomas || ''} onChange={v=>{ set('diplomas', v); updateSuggestions('diplomas', v); }} suggestions={diplomaSuggestions} placeholder="e.g., BSc Computer Science" />
          </Field>
          <Field style={{ gridColumn: '1 / -1' }}>
            <AutocompleteInput label="Work Experiences" value={values.workExperiences || ''} onChange={v=>{ set('workExperiences', v); updateSuggestions('workExperiences', v); }} suggestions={workSuggestions} placeholder="e.g., 3 years React at Acme Corp" multiline />
          </Field>
        </Row>
        <Actions>
          <input id="resume" type="file" accept=".pdf,.doc,.docx" style={{display:'none'}} onChange={e=>onFile(e.target.files?.[0])} />
          <GhostBtn htmlFor="resume">{busy ? 'Parsing…' : 'Upload Resume (mock)'}</GhostBtn>
          <Btn type="submit">Add Applicant</Btn>
        </Actions>
      </form>
    </Card>
  );
}
