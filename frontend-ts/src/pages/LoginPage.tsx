import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { LOGIN } from '../graphql/mutations';
import { useAppDispatch } from '../redux/store';
import { setUser } from '../redux/slices/authSlice';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [login, { loading, error }] = useMutation(LOGIN);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await login({ variables: { input: { email, password } } });
      dispatch(setUser({ ...data.login.user, token: data.login.token }));
      navigate('/');
    } catch (_) {}
  };

  return (
    <div style={{ maxWidth: 420, margin: '4rem auto', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', borderRadius: 12 }}>
      <h2 style={{ textAlign: 'center', color: '#1a1a2e', marginBottom: '1.5rem' }}>Welcome Back</h2>
      {error && <p style={{ color: '#e94560', textAlign: 'center', marginBottom: '1rem' }}>{error.message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required
          style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '1rem' }} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required
          style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '1rem' }} />
        <button type="submit" disabled={loading}
          style={{ padding: '0.9rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: '1rem' }}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666' }}>
        Don't have an account? <Link to="/register" style={{ color: '#e94560' }}>Register</Link>
      </p>
    </div>
  );
};

export default LoginPage;
