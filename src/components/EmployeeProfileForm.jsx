import { useEffect, useState } from 'react';
import { storage } from '../storage';

export default function EmployeeProfileForm({ user, onSaved }) {
  const existing = storage.getProfileByEmail(user.email) || {};
  const [profile, setProfile] = useState({
    name: user.name || '',
    email: user.email,
    phone: existing.phone || '',
    address: existing.address || '',
    department: existing.department || '',
    startDate: existing.startDate || '',
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    setProfile(p => ({ ...p, name: user.name || p.name }));
  }, [user.name]);

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    storage.upsertProfile(profile);
    setMsg('Profile saved');
    onSaved?.(profile);
    setTimeout(() => setMsg(''), 2000);
  }

  return (
    <div className="card">
      <h2>My Profile</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Full Name
          <input name="name" value={profile.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" value={profile.email} readOnly />
        </label>
        <label>
          Phone
          <input name="phone" value={profile.phone} onChange={handleChange} />
        </label>
        <label>
          Address
          <input name="address" value={profile.address} onChange={handleChange} />
        </label>
        <label>
          Department
          <input name="department" value={profile.department} onChange={handleChange} />
        </label>
        <label>
          Start Date
          <input type="date" name="startDate" value={profile.startDate} onChange={handleChange} />
        </label>
        <div style={{ fontSize: 14, color: '#555' }}>
          Status: <strong>{(storage.getProfileByEmail(user.email)?.status) || 'Onboarding'}</strong>
        </div>
        <button type="submit">Save Profile</button>
        {msg && <span className="success" style={{ marginLeft: 12 }}>{msg}</span>}
      </form>
    </div>
  );
}
