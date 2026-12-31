import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Form from '../Form.jsx';
import { DEPT_FIELDS } from '../data.js';

export default function DepartmentForm({ data, setData }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const current = data.find(d => d.id === id);
  if (id && !current) return <Navigate to="/list" />;

  function save(values) {
    const rec = { ...values, code: values.code.toUpperCase() };
    const others = data.filter(d => d.id !== id);
    if (others.some(d => d.name.toLowerCase() === rec.name.toLowerCase())) return { name: 'This department already exists' };
    if (others.some(d => d.code === rec.code)) return { code: 'This code is already used' };
    const newId = id || Date.now().toString(36);
    setData(id ? data.map(d => d.id === id ? { ...d, ...rec } : d) : [...data, { ...rec, id: newId, hod: null }]);
    navigate(`/details/${newId}`);
  }

  return (
    <>
      <h1>{id ? 'Update department' : 'Register a department'}</h1>
      <Form key={id || 'new'} fields={DEPT_FIELDS} initial={current || { status: 'Active' }} label={id ? 'Save changes' : 'Add department'} onSave={save}>
        <Link className="btn alt" to="/list">Cancel</Link>
      </Form>
    </>
  );
}
