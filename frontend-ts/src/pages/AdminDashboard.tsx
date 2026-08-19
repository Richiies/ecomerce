import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_PRODUCTS } from '../graphql/queries';
import { CREATE_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT } from '../graphql/mutations';
import Spinner from '../components/Spinner';
import { Product } from '../types';

const empty = { title: '', description: '', price: 0, category: '', image: '', stock: 0 };

const AdminDashboard: React.FC = () => {
  const { data, loading } = useQuery(GET_PRODUCTS, { variables: { filter: {} } });
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const refetch = { refetchQueries: [{ query: GET_PRODUCTS, variables: { filter: {} } }] };
  const [createProduct, { loading: creating }] = useMutation(CREATE_PRODUCT, refetch);
  const [updateProduct, { loading: updating }] = useMutation(UPDATE_PRODUCT, refetch);
  const [deleteProduct] = useMutation(DELETE_PRODUCT, refetch);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (editId) { await updateProduct({ variables: { id: editId, input } }); setEditId(null); }
    else { await createProduct({ variables: { input } }); }
    setForm(empty);
  };

  const startEdit = (p: Product) => { setEditId(p._id); setForm({ title: p.title, description: p.description, price: p.price, category: p.category, image: p.image, stock: p.stock }); };

  if (loading) return <Spinner />;

  return (
    <div style={{ maxWidth: 1100, margin: '2rem auto', padding: '0 1rem' }}>
      <h2 style={{ color: '#1a1a2e' }}>Admin Dashboard — Products</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem', background: '#f9f9f9', padding: '1.5rem', borderRadius: 8 }}>
        <h3 style={{ gridColumn: '1/-1', margin: 0, color: '#1a1a2e' }}>{editId ? 'Edit Product' : 'Add New Product'}</h3>
        {(['title', 'category', 'image'] as const).map((f) => (
          <input key={f} placeholder={f.charAt(0).toUpperCase() + f.slice(1)} value={form[f]} onChange={(e) => setForm((s) => ({ ...s, [f]: e.target.value }))} required style={{ padding: '0.7rem', border: '1px solid #ddd', borderRadius: 6 }} />
        ))}
        <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm((s) => ({ ...s, price: +e.target.value }))} required min={0} step={0.01} style={{ padding: '0.7rem', border: '1px solid #ddd', borderRadius: 6 }} />
        <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm((s) => ({ ...s, stock: +e.target.value }))} min={0} style={{ padding: '0.7rem', border: '1px solid #ddd', borderRadius: 6 }} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))} required style={{ padding: '0.7rem', border: '1px solid #ddd', borderRadius: 6, gridColumn: '1/-1', resize: 'vertical', minHeight: 80 }} />
        <div style={{ gridColumn: '1/-1', display: 'flex', gap: '1rem' }}>
          <button type="submit" disabled={creating || updating} style={{ padding: '0.8rem 2rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>{editId ? 'Update' : 'Add Product'}</button>
          {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }} style={{ padding: '0.8rem 1.5rem', background: '#f0f0f0', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Cancel</button>}
        </div>
      </form>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ background: '#1a1a2e', color: '#fff' }}>
            {['Image', 'Title', 'Category', 'Price', 'Stock', 'Actions'].map((h) => <th key={h} style={{ padding: '0.75rem', textAlign: 'left', fontWeight: 600 }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {data?.products?.map((p: Product, i: number) => (
              <tr key={p._id} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa', borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.6rem' }}><img src={p.image} alt={p.title} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} /></td>
                <td style={{ padding: '0.6rem', fontWeight: 500 }}>{p.title}</td>
                <td style={{ padding: '0.6rem', color: '#888', fontSize: '0.85rem' }}>{p.category}</td>
                <td style={{ padding: '0.6rem', fontWeight: 600, color: '#e94560' }}>${p.price.toFixed(2)}</td>
                <td style={{ padding: '0.6rem' }}>{p.stock}</td>
                <td style={{ padding: '0.6rem' }}>
                  <button onClick={() => startEdit(p)} style={{ marginRight: 8, padding: '4px 12px', background: '#3498db', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => { if (window.confirm('Delete?')) deleteProduct({ variables: { id: p._id } }); }} style={{ padding: '4px 12px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
