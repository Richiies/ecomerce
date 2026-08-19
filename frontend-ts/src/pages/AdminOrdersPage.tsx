import React from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_ALL_ORDERS } from '../graphql/queries';
import { UPDATE_ORDER_STATUS } from '../graphql/mutations';
import Spinner from '../components/Spinner';
import { Order } from '../types';

const STATUSES = ['processing', 'shipped', 'delivered', 'cancelled'];
const statusColor: Record<string, string> = { processing: '#f39c12', shipped: '#3498db', delivered: '#27ae60', cancelled: '#e74c3c' };

const AdminOrdersPage: React.FC = () => {
  const { data, loading } = useQuery(GET_ALL_ORDERS);
  const [updateStatus] = useMutation(UPDATE_ORDER_STATUS, { refetchQueries: [{ query: GET_ALL_ORDERS }] });
  if (loading) return <Spinner />;
  const orders: Order[] = data?.allOrders ?? [];

  return (
    <div style={{ maxWidth: 1100, margin: '2rem auto', padding: '0 1rem' }}>
      <h2 style={{ color: '#1a1a2e' }}>Admin — All Orders</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {orders.map((o) => (
          <div key={o._id} style={{ border: '1px solid #eee', borderRadius: 8, padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <div>
                <span style={{ fontWeight: 600, marginRight: 12 }}>#{o._id.slice(-8).toUpperCase()}</span>
                <span style={{ color: '#888', fontSize: '0.85rem' }}>{o.user?.name} ({o.user?.email})</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ padding: '2px 12px', borderRadius: 12, background: statusColor[o.orderStatus] ?? '#888', color: '#fff', fontSize: '0.8rem' }}>{o.orderStatus}</span>
                <select value={o.orderStatus} onChange={(e) => updateStatus({ variables: { id: o._id, orderStatus: e.target.value } })}
                  style={{ padding: '4px 8px', border: '1px solid #ddd', borderRadius: 4, fontSize: '0.85rem' }}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.85rem' }}>
              <span>{o.items.length} item(s) — {new Date(o.createdAt).toLocaleDateString()}</span>
              <span style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '1rem' }}>Total: ${o.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrdersPage;
