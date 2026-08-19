import React from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { Product } from '../types';
import { ADD_TO_CART } from '../graphql/mutations';
import { GET_CART } from '../graphql/queries';
import { useAppSelector } from '../redux/store';

interface Props { product: Product; }

const ProductCard: React.FC<Props> = ({ product }) => {
  const user = useAppSelector((s) => s.auth.user);
  const [addToCart, { loading }] = useMutation(ADD_TO_CART, {
    refetchQueries: [{ query: GET_CART }],
  });

  const handleAdd = () => {
    if (!user) return alert('Please login to add to cart');
    addToCart({ variables: { productId: product._id, quantity: 1 } });
  };

  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' }}>
      <Link to={`/products/${product._id}`}>
        <img src={product.image} alt={product.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
      </Link>
      <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: '0.75rem', color: '#888', background: '#f0f0f0', padding: '2px 8px', borderRadius: 12, width: 'fit-content' }}>{product.category}</span>
        <Link to={`/products/${product._id}`} style={{ textDecoration: 'none', color: '#1a1a2e', fontWeight: 600, fontSize: '1rem' }}>{product.title}</Link>
        <p style={{ color: '#e94560', fontWeight: 700, fontSize: '1.1rem', margin: 0 }}>${product.price.toFixed(2)}</p>
        <p style={{ color: '#888', fontSize: '0.8rem', margin: 0 }}>Stock: {product.stock}</p>
        <button onClick={handleAdd} disabled={loading || product.stock === 0}
          style={{ marginTop: 'auto', background: product.stock === 0 ? '#ccc' : '#e94560', color: '#fff', border: 'none', padding: '0.5rem', borderRadius: 6, cursor: product.stock === 0 ? 'not-allowed' : 'pointer', fontWeight: 600 }}>
          {product.stock === 0 ? 'Out of Stock' : loading ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
