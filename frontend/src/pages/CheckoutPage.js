import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { placeOrder } from '../redux/slices/orderSlice';
import { clearCartLocal } from '../redux/slices/cartSlice';
import * as orderService from '../services/orderService';
import '../styles/CheckoutPage.css';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

const CheckoutForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const { total } = useSelector((state) => state.cart);

  const [address, setAddress] = useState({ street: '', city: '', state: '', zipCode: '', country: '' });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    if (!address.street || !address.city || !address.country) {
      setError('Please fill in all required address fields.');
      return;
    }
    setProcessing(true);
    setError('');
    try {
      const { data } = await orderService.createPaymentIntent();
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: { card: elements.getElement(CardElement) }
      });
      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
        return;
      }
      const orderResult = await dispatch(placeOrder({
        shippingAddress: address,
        paymentIntentId: result.paymentIntent.id
      }));
      if (placeOrder.fulfilled.match(orderResult)) {
        dispatch(clearCartLocal());
        navigate('/orders');
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
    }
    setProcessing(false);
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h3>Shipping Address</h3>
      <input name="street" placeholder="Street *" value={address.street} onChange={handleChange} required />
      <input name="city" placeholder="City *" value={address.city} onChange={handleChange} required />
      <input name="state" placeholder="State" value={address.state} onChange={handleChange} />
      <input name="zipCode" placeholder="ZIP Code" value={address.zipCode} onChange={handleChange} />
      <input name="country" placeholder="Country *" value={address.country} onChange={handleChange} required />

      <h3>Payment Details</h3>
      <div className="card-element-wrapper">
        <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
      </div>

      {error && <p className="error-msg">{error}</p>}

      <div className="checkout-total">
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
      <button className="btn-primary btn-large" type="submit" disabled={!stripe || processing}>
        {processing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
      </button>
    </form>
  );
};

const CheckoutPage = () => (
  <div className="checkout-page">
    <h2>Checkout</h2>
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  </div>
);

export default CheckoutPage;
