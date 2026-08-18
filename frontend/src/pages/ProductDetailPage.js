import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addItemToCart } from '../redux/slices/cartSlice';
import Spinner from '../components/Spinner';
import '../styles/ProductDetail.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selected: product, loading } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    dispatch(addItemToCart({ productId: product._id, quantity: 1 }));
    navigate('/cart');
  };

  if (loading) return <Spinner />;
  if (!product) return <p className="error-msg">Product not found.</p>;

  return (
    <div className="product-detail">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-content">
        <img src={product.image} alt={product.title} className="detail-image" />
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="detail-description">{product.description}</p>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-stock">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
          <button
            className="btn-primary btn-large"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
