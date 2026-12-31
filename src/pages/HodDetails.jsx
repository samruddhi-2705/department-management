import { Link, useNavigate, useParams } from 'react-router-dom';
import Form from '../Form.jsx';
import { HOD_FIELDS } from '../data.js';

export default function HodDetails({ data, setData, ask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const d = data.find(x => x.id === id);
  const update = hod => { setData(data.map(x => x.id === id ? { ...x, hod } : x)); navigate('/hod'); };

  function save(hod) {
    if (data.some(x => x.id !== id && x.hod?.email.toLowerCase() === hod.email.toLowerCase()))
      return { email: 'This person already heads another department' };
    update(hod);
  }

  return (
    <>
      <h1>HOD details</h1>
      {d && <>
        <h2>{d.hod ? 'Edit' : 'Assign'} HOD for {d.name}</h2>
        <Form key={id} fields={HOD_FIELDS} initial={d.hod || {}} label="Save HOD" onSave={save}>
          <Link className="btn alt" to="/hod">Cancel</Link>
          {d.hod && <button type="button" className="btn del" onClick={() => ask(`Remove ${d.hod.name} as HOD?`, 'Remove', () => update(null))}>Remove HOD</button>}
        </Form>
      </>}
      <div className="box scroll">
        <table>
          <thead><tr>{['Department','HOD','Email','Mobile','Action'].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{data.map(x => (
            <tr key={x.id}>
              <td>{x.name}</td><td>{x.hod?.name || 'Not assigned'}</td><td>{x.hod?.email}</td><td>{x.hod?.phone}</td>
              <td><Link className="btn alt sm" to={`/hod/${x.id}`}>{x.hod ? 'Edit' : 'Assign'}</Link></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}
