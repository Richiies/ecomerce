import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_CART } from '../graphql/queries';
import { CLEAR_CART } from '../graphql/mutations';
import CartItemComponent from '../components/CartItem';
import Spinner from '../components/Spinner';
import { Cart } from '../types';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { data, loading } = useQuery(GET_CART);
  const [clearCart] = useMutation(CLEAR_CART, { refetchQueries: [{ query: GET_CART }] });

  if (loading) return <Spinner />;
  const cart: Cart = data?.cart ?? { items: [], total: 0 };

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem' }}>
      <h2 style={{ color: '#1a1a2e' }}>Shopping Cart</h2>
      {cart.items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: '#888', marginBottom: '1rem' }}>Your cart is empty.</p>
          <button onClick={() => navigate('/')} style={{ padding: '0.8rem 2rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>Shop Now</button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 2, minWidth: 300 }}>
            {cart.items.map((item) => <CartItemComponent key={item._id} item={item} />)}
            <button onClick={() => clearCart()} style={{ marginTop: 8, padding: '0.5rem 1rem', background: '#fff', border: '1px solid #e94560', color: '#e94560', borderRadius: 6, cursor: 'pointer' }}>Clear Cart</button>
          </div>
          <div style={{ flex: 1, minWidth: 240, border: '1px solid #eee', borderRadius: 8, padding: '1.5rem', height: 'fit-content' }}>
            <h3 style={{ marginTop: 0 }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span>Subtotal ({cart.items.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>
            <hr />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1.5rem' }}>
              <span>Total</span><span>${cart.total.toFixed(2)}</span>
            </div>
            <button onClick={() => navigate('/checkout')} style={{ width: '100%', padding: '0.9rem', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: '1rem' }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
