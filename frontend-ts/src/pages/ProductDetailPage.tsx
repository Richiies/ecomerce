import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_PRODUCT, GET_CART } from '../graphql/queries';
import { ADD_TO_CART } from '../graphql/mutations';
import Spinner from '../components/Spinner';
import { useAppSelector } from '../redux/store';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);
  const { data, loading } = useQuery(GET_PRODUCT, { variables: { id } });
  const [addToCart, { loading: adding }] = useMutation(ADD_TO_CART, { refetchQueries: [{ query: GET_CART }] });

  if (loading) return <Spinner />;
  const p = data?.product;
  if (!p) return <p style={{ textAlign: 'center', padding: '3rem' }}>Product not found.</p>;

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <img src={p.image} alt={p.title} style={{ width: 400, height: 400, objectFit: 'cover', borderRadius: 12, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 280 }}>
        <span style={{ background: '#f0f0f0', padding: '4px 12px', borderRadius: 12, fontSize: '0.8rem', color: '#888' }}>{p.category}</span>
        <h1 style={{ margin: '1rem 0 0.5rem', color: '#1a1a2e' }}>{p.title}</h1>
        <p style={{ fontSize: '2rem', color: '#e94560', fontWeight: 700, margin: '0 0 1rem' }}>${p.price.toFixed(2)}</p>
        <p style={{ color: '#555', lineHeight: 1.7 }}>{p.description}</p>
        <p style={{ color: p.stock > 0 ? '#27ae60' : '#e74c3c', fontWeight: 600 }}>{p.stock > 0 ? `${p.stock} in stock` : 'Out of Stock'}</p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button onClick={() => { if (!user) return navigate('/login'); addToCart({ variables: { productId: p._id, quantity: 1 } }); }}
            disabled={adding || p.stock === 0}
            style={{ flex: 1, padding: '0.8rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: '1rem' }}>
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
          <button onClick={() => navigate(-1)} style={{ padding: '0.8rem 1.5rem', background: '#f0f0f0', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
