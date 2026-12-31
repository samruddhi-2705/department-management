import { Link } from 'react-router-dom';
import { BRANCHES, seed } from '../data.js';

export default function Dashboard({ data, setData, ask }) {
  const active = data.filter(d => d.status === 'Active').length;
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">
        {[['Total departments', data.length], ['Active departments', active], ['Inactive departments', data.length - active]].map(([t, n]) =>
          <div className="box" key={t}>{t}<strong>{n}</strong></div>)}
      </div>
      <div className="box scroll">
        <h2>Departments by branch</h2>
        <table>
          <thead><tr><th>Branch</th><th>Departments</th><th>Student intake</th></tr></thead>
          <tbody>{BRANCHES.map(b => {
            const rows = data.filter(d => d.branch === b);
            return <tr key={b}><td>{b}</td><td>{rows.length}</td><td>{rows.reduce((s, d) => s + Number(d.intake), 0)}</td></tr>;
          })}</tbody>
        </table>
      </div>
      <div className="row">
        <Link className="btn" to="/register">Add department</Link>
        <button className="btn alt" onClick={() => ask('Replace all records with the sample records?', 'Restore', () => setData(seed()))}>Restore sample records</button>
      </div>
    </>
  );
}
