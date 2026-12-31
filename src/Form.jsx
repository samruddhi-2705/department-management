import { useState } from 'react';

export default function Form({ fields, initial, label, onSave, children }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(([n]) => [n, String(initial[n] ?? '')])));
  const [errors, setErrors] = useState({});

  function submit(e) {
    e.preventDefault();
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
    const found = {};
    fields.forEach(([n, , , check]) => { const msg = check(clean[n]); if (msg) found[n] = msg; });
    setErrors(Object.keys(found).length ? found : onSave(clean) || {});
  }

  return (
    <form className="box" noValidate onSubmit={submit}>
      <div className="grid">
        {fields.map(([n, title, type]) => {
          const props = { name: n, value: values[n], 'aria-invalid': !!errors[n], onChange: e => setValues({ ...values, [n]: e.target.value }) };
          return (
            <label key={n} className={type === 'area' ? 'wide' : ''}>{title}
              {Array.isArray(type)
                ? <select {...props}><option value="">Select</option>{type.map(o => <option key={o}>{o}</option>)}</select>
                : type === 'area' ? <textarea rows="3" maxLength="300" {...props} /> : <input type={type} {...props} />}
              <small>{errors[n]}</small>
            </label>
          );
        })}
      </div>
      <div className="row"><button className="btn">{label}</button>{children}</div>
    </form>
  );
}
