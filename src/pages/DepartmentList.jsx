import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRANCHES } from '../data.js';

export default function DepartmentList({ data, remove, searchOnly }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [branch, setBranch] = useState('');
  const text = q.trim().toLowerCase();
  const rows = data.filter(d =>
    (d.name.toLowerCase().includes(text) || d.code.toLowerCase().includes(text)) &&
    (!status || d.status === status) && (!branch || d.branch === branch));

  return (
    <>
      <h1>{searchOnly ? 'Search departments' : 'Department list'}</h1>
      <div className="row filters box">
        <input type="search" placeholder="Search by name or code" aria-label="Search by name or code" value={q} onChange={e => setQ(e.target.value)} />
        {!searchOnly && <>
          <select aria-label="Status" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">All statuses</option><option>Active</option><option>Inactive</option>
          </select>
          <select aria-label="Branch" value={branch} onChange={e => setBranch(e.target.value)}>
            <option value="">All branches</option>{BRANCHES.map(b => <option key={b}>{b}</option>)}
          </select>
        </>}
      </div>
      <p>Showing {rows.length} of {data.length}</p>
      {rows.length === 0 ? <div className="box">No departments found. Change the search or filters.</div> : (
        <div className="box scroll">
          <table>
            <thead><tr>{['Code','Department','Branch','Status','HOD','Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{rows.map(d => (
              <tr key={d.id}>
                <td>{d.code}</td><td>{d.name}</td><td>{d.branch}</td>
                <td><span className={d.status === 'Active' ? 'tag' : 'tag off'}>{d.status}</span></td>
                <td>{d.hod?.name || 'Not assigned'}</td>
                <td><div className="row">
                  <Link className="btn sm" to={`/details/${d.id}`}>View</Link>
                  <Link className="btn alt sm" to={`/edit/${d.id}`}>Edit</Link>
                  <button className="btn del sm" onClick={() => remove(d)}>Delete</button>
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </>
  );
}
