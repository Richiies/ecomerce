import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { REGISTER } from '../graphql/mutations';
import { useAppDispatch } from '../redux/store';
import { setUser } from '../redux/slices/authSlice';

const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [register, { loading, error }] = useMutation(REGISTER);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await register({ variables: { input: { name, email, password } } });
      dispatch(setUser({ ...data.register.user, token: data.register.token }));
      navigate('/');
    } catch (_) {}
  };

  return (
    <div style={{ maxWidth: 420, margin: '4rem auto', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', borderRadius: 12 }}>
      <h2 style={{ textAlign: 'center', color: '#1a1a2e', marginBottom: '1.5rem' }}>Create Account</h2>
      {error && <p style={{ color: '#e94560', textAlign: 'center', marginBottom: '1rem' }}>{error.message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required
          style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '1rem' }} />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required
          style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '1rem' }} />
        <input type="password" placeholder="Password (min 6 chars)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
          style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '1rem' }} />
        <button type="submit" disabled={loading}
          style={{ padding: '0.9rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: '1rem' }}>
          {loading ? 'Creating...' : 'Register'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666' }}>
        Already have an account? <Link to="/login" style={{ color: '#e94560' }}>Login</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
