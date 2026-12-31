import { Link, Navigate, useParams } from 'react-router-dom';
import { DEPT_FIELDS, HOD_FIELDS } from '../data.js';

const Info = ({ fields, source }) => (
  <dl>{fields.map(([n, label]) => <div key={n}><dt>{label.replace(' (optional)', '')}</dt><dd>{source[n] === '' ? 'Not provided' : source[n]}</dd></div>)}</dl>
);

export default function DepartmentDetails({ data, remove }) {
  const { id } = useParams();
  const d = data.find(x => x.id === id);
  if (!d) return <Navigate to="/list" />;
  return (
    <>
      <h1>{d.name}</h1>
      <div className="box"><Info fields={DEPT_FIELDS} source={d} /></div>
      <div className="box"><h2>Head of Department</h2>{d.hod ? <Info fields={HOD_FIELDS} source={d.hod} /> : <p>No HOD assigned yet.</p>}</div>
      <div className="row">
        <Link className="btn" to={`/edit/${d.id}`}>Edit department</Link>
        <Link className="btn alt" to={`/hod/${d.id}`}>{d.hod ? 'Edit HOD' : 'Assign HOD'}</Link>
        <button className="btn del" onClick={() => remove(d)}>Delete</button>
      </div>
    </>
  );
}
