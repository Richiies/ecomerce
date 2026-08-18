import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOrders, changeOrderStatus } from '../redux/slices/orderSlice';
import Spinner from '../components/Spinner';
import '../styles/AdminOrders.css';

const statusOptions = ['processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrdersPage = () => {
  const dispatch = useDispatch();
  const { list: orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = (id, orderStatus) => {
    dispatch(changeOrderStatus({ id, orderStatus }));
  };

  if (loading) return <Spinner />;

  return (
    <div className="admin-orders">
      <h2>All Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>#{order._id.slice(-8).toUpperCase()}</td>
                <td>
                  <div>{order.user?.name}</div>
                  <small>{order.user?.email}</small>
                </td>
                <td>
                  {order.items.map((item, i) => (
                    <div key={i}>{item.title} ×{item.quantity}</div>
                  ))}
                </td>
                <td>${order.totalAmount.toFixed(2)}</td>
                <td className={`payment-${order.paymentStatus}`}>{order.paymentStatus}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                  <select
                    value={order.orderStatus}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className={`status-select status-${order.orderStatus}`}
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminOrdersPage;
