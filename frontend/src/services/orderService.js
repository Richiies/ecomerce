import api from './api';
export const createOrder = (data) => api.post('/orders', data);
export const getMyOrders = () => api.get('/orders/my-orders');
export const getAllOrders = () => api.get('/orders');
export const updateOrderStatus = (id, orderStatus) => api.put(`/orders/${id}`, { orderStatus });
export const createPaymentIntent = () => api.post('/payment/create-payment-intent');
