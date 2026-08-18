import React from 'react';
import { useDispatch } from 'react-redux';
import { updateItem, removeItem } from '../redux/slices/cartSlice';
import '../styles/CartItem.css';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleQuantityChange = (newQty) => {
    if (newQty < 1) {
      dispatch(removeItem(item._id));
    } else {
      dispatch(updateItem({ itemId: item._id, quantity: newQty }));
    }
  };

  return (
    <div className="cart-item">
      <img src={item.product?.image} alt={item.product?.title} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.product?.title}</h4>
        <p className="cart-item-price">${item.product?.price?.toFixed(2)}</p>
      </div>
      <div className="cart-item-controls">
        <button onClick={() => handleQuantityChange(item.quantity - 1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => handleQuantityChange(item.quantity + 1)}>+</button>
      </div>
      <p className="cart-item-subtotal">
        ${(item.product?.price * item.quantity).toFixed(2)}
      </p>
      <button className="btn-remove" onClick={() => dispatch(removeItem(item._id))}>
        ✕
      </button>
    </div>
  );
};

export default CartItem;
