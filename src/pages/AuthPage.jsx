import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabit } from '../context/HabitContext';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);
  const { login, signup } = useHabit();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    const success = mode === 'login' ? login(username, password) : signup(username, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError(mode === 'login' ? 'Invalid credentials.' : 'Username already taken.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="auth-page">
      <div className={`auth-card ${shake ? 'shake' : ''}`}>
        <div className="auth-logo">🌳</div>
        <h1 className="auth-title">GroveTracker</h1>
        <p className="auth-subtitle">Build habits. Grow your forest.</p>

        <div className="auth-tabs">
          <button className={`tab-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => { setMode('login'); setError(''); }}>Login</button>
          <button className={`tab-btn ${mode === 'signup' ? 'active' : ''}`} onClick={() => { setMode('signup'); setError(''); }}>Sign Up</button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="field-group">
            <label>Username</label>
            <input ref={inputRef} id="username" type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Your username" autoComplete="username" />
          </div>
          <div className="field-group">
            <label>Password</label>
            <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          </div>
          {error && <p className="auth-error">⚠️ {error}</p>}
          <button id="auth-submit" type="submit" className="btn-primary">
            {mode === 'login' ? 'Enter Grove' : 'Plant My First Seed'}
          </button>
        </form>

        <p className="auth-hint">
          {mode === 'login' ? "Don't have an account?" : 'Already have one?'}{' '}
          <span className="link" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
            {mode === 'login' ? 'Sign up' : 'Login'}
          </span>
        </p>
      </div>

      <div className="auth-bg-trees" aria-hidden>
        {['🌲', '🌳', '🌴', '🎋', '🌵'].map((t, i) => (
          <span key={i} className="bg-tree" style={{ '--i': i }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
