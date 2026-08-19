import React from 'react';
import { useMutation } from '@apollo/client';
import { CartItem } from '../types';
import { UPDATE_CART_ITEM, REMOVE_FROM_CART } from '../graphql/mutations';
import { GET_CART } from '../graphql/queries';

interface Props { item: CartItem; }

const CartItemComponent: React.FC<Props> = ({ item }) => {
  const refetch = { refetchQueries: [{ query: GET_CART }] };
  const [updateItem] = useMutation(UPDATE_CART_ITEM, refetch);
  const [removeItem] = useMutation(REMOVE_FROM_CART, refetch);

  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: 8, marginBottom: 8 }}>
      <img src={item.product.image} alt={item.product.title} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6 }} />
      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, fontWeight: 600 }}>{item.product.title}</p>
        <p style={{ margin: '4px 0', color: '#e94560', fontWeight: 700 }}>${item.product.price.toFixed(2)}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => updateItem({ variables: { itemId: item._id, quantity: item.quantity - 1 } })} style={{ width: 30, height: 30, borderRadius: '50%', border: '1px solid #ccc', cursor: 'pointer', fontSize: '1rem' }}>-</button>
        <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
        <button onClick={() => updateItem({ variables: { itemId: item._id, quantity: item.quantity + 1 } })} style={{ width: 30, height: 30, borderRadius: '50%', border: '1px solid #ccc', cursor: 'pointer', fontSize: '1rem' }}>+</button>
      </div>
      <p style={{ margin: 0, fontWeight: 700, minWidth: 64, textAlign: 'right' }}>${(item.product.price * item.quantity).toFixed(2)}</p>
      <button onClick={() => removeItem({ variables: { itemId: item._id } })} style={{ background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
    </div>
  );
};

export default CartItemComponent;
