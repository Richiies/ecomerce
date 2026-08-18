import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../redux/slices/orderSlice';
import Spinner from '../components/Spinner';
import '../styles/OrdersPage.css';

const statusColors = {
  processing: '#f59e0b',
  shipped: '#3b82f6',
  delivered: '#10b981',
  cancelled: '#ef4444'
};

const OrdersPage = () => {
  const dispatch = useDispatch();
  const { list: orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (loading) return <Spinner />;

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
              <span
                className="order-status"
                style={{ backgroundColor: statusColors[order.orderStatus] }}
              >
                {order.orderStatus}
              </span>
              <span className="order-date">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="order-items">
              {order.items.map((item, idx) => (
                <div key={idx} className="order-item">
                  <img src={item.image} alt={item.title} />
                  <span>{item.title} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="order-footer">
              <span>Payment: <strong>{order.paymentStatus}</strong></span>
              <span className="order-total">Total: <strong>${order.totalAmount.toFixed(2)}</strong></span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OrdersPage;
