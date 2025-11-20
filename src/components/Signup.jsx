import { useState } from 'react';
import { storage, roles } from '../storage';

export default function Signup({ onSignup, goToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(roles.EMPLOYEE);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const existing = storage.findUserByEmail(email.trim());
    if (existing) {
      setError('A user with this email already exists');
      return;
    }
    const user = { name: name.trim(), email: email.trim(), password, role };
    storage.addUser(user);
    // Also create/ensure a basic employee profile so HR can see new hires
    if (role === roles.EMPLOYEE) {
      storage.upsertProfile({ name: user.name, email: user.email, status: 'Onboarding' });
    }
    onSignup?.(user);
  }

  return (
    <div className="auth-card">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Full Name
          <input value={name} onChange={e => setName(e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </label>
        <label>
          Role
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value={roles.EMPLOYEE}>Employee</option>
            <option value={roles.HR}>HR</option>
          </select>
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit">Create account</button>
      </form>
      <p>
        Already have an account?{' '}
        <button className="link" type="button" onClick={goToLogin}>Log in</button>
      </p>
    </div>
  );
}
