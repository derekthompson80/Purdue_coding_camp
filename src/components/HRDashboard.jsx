import { useMemo, useState } from 'react';
import { storage } from '../storage';

const STATUSES = ['Onboarding', 'Active', 'Inactive'];

export default function HRDashboard() {
  const [q, setQ] = useState('');
  const [sortKey, setSortKey] = useState('name'); // name | department | status | startDate
  const [sortDir, setSortDir] = useState('asc'); // asc | desc
  const [profiles, setProfiles] = useState(storage.getProfiles());
  const [adding, setAdding] = useState({ name: '', email: '', department: '', status: 'Onboarding', phone: '', startDate: '', address: '', notes: '' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEmail, setEditingEmail] = useState(null);
  const [editDraft, setEditDraft] = useState(null);

  function refresh() {
    setProfiles(storage.getProfiles());
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!adding.email) return;
    storage.upsertProfile(adding);
    setAdding({ name: '', email: '', department: '', status: 'Onboarding', phone: '', startDate: '', address: '', notes: '' });
    setShowAddModal(false);
    refresh();
  }

  function startEdit(email) {
    const p = profiles.find(x => x.email === email);
    setEditingEmail(email);
    setEditDraft({ ...p });
  }

  function cancelEdit() {
    setEditingEmail(null);
    setEditDraft(null);
  }

  function saveEdit() {
    if (!editDraft?.email) return;
    // Email is the key; prevent changing it from here to avoid orphaning
    const { email, ...rest } = editDraft;
    storage.upsertProfile({ email, ...rest });
    setEditingEmail(null);
    setEditDraft(null);
    refresh();
  }

  function remove(email) {
    const ok = confirm(`Delete profile for ${email}?`);
    if (!ok) return;
    storage.deleteProfile(email);
    refresh();
  }

  function exportCSV() {
    const rows = filtered.map(p => ({
      name: p.name || '',
      email: p.email || '',
      department: p.department || '',
      status: p.status || '',
      phone: p.phone || '',
      startDate: p.startDate || '',
      address: p.address || '',
      notes: p.notes || ''
    }));
    const header = Object.keys(rows[0] || { name: '', email: '', department: '', status: '', phone: '', startDate: '', address: '', notes: '' });
    const csv = [header.join(','), ...rows.map(r => header.map(k => escapeCSV(r[k])).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employees.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeCSV(value) {
    const s = String(value ?? '');
    if (/[",\n]/.test(s)) {
      return '"' + s.replaceAll('"', '""') + '"';
    }
    return s;
  }

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let arr = profiles.filter(p => {
      if (!term) return true;
      return (
        (p.name || '').toLowerCase().includes(term) ||
        (p.email || '').toLowerCase().includes(term) ||
        (p.department || '').toLowerCase().includes(term) ||
        (p.status || '').toLowerCase().includes(term)
      );
    });
    arr.sort((a, b) => {
      const av = (a[sortKey] || '').toString().toLowerCase();
      const bv = (b[sortKey] || '').toString().toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [q, profiles, sortKey, sortDir]);

  function handleChange(setter) {
    return (e) => setter(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="card">
      <h2>HR Dashboard</h2>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
        <input
          placeholder="Search by name, email, department, or status"
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{ flex: 1, minWidth: 240, padding: 8 }}
        />
        <select value={sortKey} onChange={e => setSortKey(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="department">Sort: Department</option>
          <option value="status">Sort: Status</option>
          <option value="startDate">Sort: Start Date</option>
        </select>
        <button type="button" onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}>
          {sortDir === 'asc' ? 'Asc' : 'Desc'}
        </button>
        <button type="button" onClick={() => setShowAddModal(true)}>Add Employee</button>
        <button type="button" onClick={exportCSV}>Export CSV</button>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: 24,
            borderRadius: 8,
            maxWidth: 600,
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            <h3 style={{ marginTop: 0 }}>Add Employee</h3>
            <form onSubmit={handleAdd} className="form" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              <label>
                Full Name
                <input name="name" value={adding.name} onChange={handleChange(setAdding)} />
              </label>
              <label>
                Email
                    <input type="email" name="email" value={adding.email} onChange={handleChange(setAdding)} required />
                  </label>
                  <label>
                    Department
                    <input name="department" value={adding.department} onChange={handleChange(setAdding)} />
                  </label>
                  <label>
                    Status
                    <select name="status" value={adding.status} onChange={handleChange(setAdding)}>
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </label>
                  <label>
                    Phone
            <input name="phone" value={adding.phone} onChange={handleChange(setAdding)} />
          </label>
          <label>
            Start Date
            <input type="date" name="startDate" value={adding.startDate} onChange={handleChange(setAdding)} />
          </label>
          <label style={{ gridColumn: '1 / -1' }}>
            Address
            <input name="address" value={adding.address} onChange={handleChange(setAdding)} />
          </label>
          <label style={{ gridColumn: '1 / -1' }}>
            Notes
                    <input name="notes" value={adding.notes} onChange={handleChange(setAdding)} />
                  </label>
                  <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8 }}>
                    <button type="submit">Add Employee</button>
                    <button type="button" onClick={() => setShowAddModal(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
        <p>No employee profiles yet.</p>
      ) : (
        <div className="list">
          {filtered.map(p => (
            <div key={p.email} className="list-item" style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
              {editingEmail === p.email ? (
                <div className="form" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  <label>
                    Full Name
                    <input name="name" value={editDraft.name || ''} onChange={e => setEditDraft(d => ({ ...d, name: e.target.value }))} />
                  </label>
                  <label>
                    Email (fixed)
                    <input name="email" value={editDraft.email} readOnly />
                  </label>
                  <label>
                    Department
                    <input name="department" value={editDraft.department || ''} onChange={e => setEditDraft(d => ({ ...d, department: e.target.value }))} />
                  </label>
                  <label>
                    Status
                    <select name="status" value={editDraft.status || ''} onChange={e => setEditDraft(d => ({ ...d, status: e.target.value }))}>
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </label>
                  <label>
                    Phone
                    <input name="phone" value={editDraft.phone || ''} onChange={e => setEditDraft(d => ({ ...d, phone: e.target.value }))} />
                  </label>
                  <label>
                    Start Date
                    <input type="date" name="startDate" value={editDraft.startDate || ''} onChange={e => setEditDraft(d => ({ ...d, startDate: e.target.value }))} />
                  </label>
                  <label style={{ gridColumn: '1 / -1' }}>
                    Address
                    <input name="address" value={editDraft.address || ''} onChange={e => setEditDraft(d => ({ ...d, address: e.target.value }))} />
                  </label>
                  <label style={{ gridColumn: '1 / -1' }}>
                    Notes
                    <input name="notes" value={editDraft.notes || ''} onChange={e => setEditDraft(d => ({ ...d, notes: e.target.value }))} />
                  </label>
                  <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8 }}>
                    <button onClick={saveEdit}>Save</button>
                    <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div><strong>{p.name || '(no name)'}</strong> — {p.department || 'N/A'} — <em>{p.status || '—'}</em></div>
                  <div style={{ fontSize: 12, color: '#666' }}>{p.email}</div>
                  <div style={{ fontSize: 12, color: '#666' }}>Phone: {p.phone || '—'} | Start: {p.startDate || '—'}</div>
                  <div style={{ fontSize: 12, color: '#666' }}>Address: {p.address || '—'}</div>
                  {p.notes && <div style={{ fontSize: 12, color: '#666' }}>Notes: {p.notes}</div>}
                  <div style={{ marginTop: 6, display: 'flex', gap: 8 }}>
                    <button onClick={() => startEdit(p.email)}>Edit</button>
                    <button className="danger" onClick={() => remove(p.email)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
