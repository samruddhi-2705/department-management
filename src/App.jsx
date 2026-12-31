import { useEffect, useState } from 'react';
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { seed } from './data.js';
import Dashboard from './pages/Dashboard.jsx';
import DepartmentForm from './pages/DepartmentForm.jsx';
import DepartmentList from './pages/DepartmentList.jsx';
import DepartmentDetails from './pages/DepartmentDetails.jsx';
import HodDetails from './pages/HodDetails.jsx';

const KEY = 'dept-app-v1';
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d)) return d; } catch {}
  return seed();
}

export default function App() {
  const [data, setData] = useState(load);
  const [dialog, setDialog] = useState(null);
  const navigate = useNavigate();
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} }, [data]);

  const ask = (message, label, action) => setDialog({ message, label, action });
  const remove = d => ask(`Delete ${d.name}? This cannot be undone.`, 'Delete', () => {
    setData(list => list.filter(x => x.id !== d.id));
    navigate('/list');
  });
  const props = { data, setData, ask, remove };

  return (
    <>
      <header>
        <b>College department management</b>
        <nav>
          {[['/','Dashboard'],['/register','Register'],['/list','Department list'],['/hod','HOD details'],['/search','Search']].map(([to, text]) =>
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'on' : ''}>{text}</NavLink>)}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/register" element={<DepartmentForm key="new" {...props} />} />
          <Route path="/edit/:id" element={<DepartmentForm key="edit" {...props} />} />
          <Route path="/list" element={<DepartmentList key="list" {...props} />} />
          <Route path="/search" element={<DepartmentList key="search" searchOnly {...props} />} />
          <Route path="/details/:id" element={<DepartmentDetails {...props} />} />
          <Route path="/hod/:id?" element={<HodDetails {...props} />} />
          <Route path="*" element={<Dashboard {...props} />} />
        </Routes>
      </main>
      {dialog && (
        <dialog ref={el => el && !el.open && el.showModal()} onClose={() => setDialog(null)}>
          <p>{dialog.message}</p>
          <div className="row">
            <button className="btn del" onClick={() => { dialog.action(); setDialog(null); }}>{dialog.label}</button>
            <button className="btn alt" onClick={() => setDialog(null)}>Cancel</button>
          </div>
        </dialog>
      )}
    </>
  );
}
