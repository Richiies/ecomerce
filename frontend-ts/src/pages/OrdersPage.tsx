import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_MY_ORDERS } from '../graphql/queries';
import Spinner from '../components/Spinner';
import { Order } from '../types';

const OrdersPage: React.FC = () => {
  const { data, loading } = useQuery(GET_MY_ORDERS);
  if (loading) return <Spinner />;
  const orders: Order[] = data?.myOrders ?? [];

  const statusColor: Record<string, string> = { processing: '#f39c12', shipped: '#3498db', delivered: '#27ae60', cancelled: '#e74c3c' };

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem' }}>
      <h2 style={{ color: '#1a1a2e' }}>My Orders</h2>
      {orders.length === 0 ? <p style={{ color: '#888' }}>No orders yet.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map((o) => (
            <div key={o._id} style={{ border: '1px solid #eee', borderRadius: 8, padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: '0.85rem', color: '#888' }}>Order #{o._id.slice(-8).toUpperCase()}</span>
                <span style={{ fontSize: '0.85rem', color: '#888' }}>{new Date(o.createdAt).toLocaleDateString()}</span>
                <span style={{ padding: '2px 12px', borderRadius: 12, background: statusColor[o.orderStatus] ?? '#888', color: '#fff', fontSize: '0.8rem', fontWeight: 600 }}>{o.orderStatus}</span>
                <span style={{ padding: '2px 12px', borderRadius: 12, background: o.paymentStatus === 'paid' ? '#27ae60' : '#f39c12', color: '#fff', fontSize: '0.8rem' }}>{o.paymentStatus}</span>
              </div>
              {o.items.map((item) => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderTop: '1px solid #f5f5f5' }}>
                  <span>{item.title} × {item.quantity}</span>
                  <span style={{ fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12, fontWeight: 700, fontSize: '1.1rem' }}>
                Total: ${o.totalAmount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
