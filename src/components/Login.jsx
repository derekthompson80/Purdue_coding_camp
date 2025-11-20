import { useState } from 'react';
import { storage } from '../storage';

export default function Login({ onLogin, goToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const user = storage.findUserByEmail(email.trim());
    if (!user || user.password !== password) {
      setError('Invalid email or password');
      return;
    }
    onLogin?.(user);
  }

  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account?{' '}
        <button className="link" type="button" onClick={goToSignup}>Sign up</button>
      </p>
    </div>
  );
}
