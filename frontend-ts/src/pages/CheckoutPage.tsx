import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { CREATE_ORDER } from '../graphql/mutations';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ street: '', city: '', state: '', zipCode: '', country: '' });
  const [createOrder, { loading, error }] = useMutation(CREATE_ORDER);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createOrder({ variables: { input: { shippingAddress: form } } });
      navigate('/orders');
    } catch (_) {}
  };

  return (
    <div style={{ maxWidth: 560, margin: '2rem auto', padding: '0 1rem' }}>
      <h2 style={{ color: '#1a1a2e' }}>Checkout</h2>
      {error && <p style={{ color: '#e94560' }}>{error.message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3>Shipping Address</h3>
        {(['street', 'city', 'state', 'zipCode', 'country'] as const).map((field) => (
          <input key={field} name={field} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]} onChange={handleChange} required
            style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '1rem' }} />
        ))}
        <button type="submit" disabled={loading}
          style={{ padding: '0.9rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: '1rem', marginTop: '0.5rem' }}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
