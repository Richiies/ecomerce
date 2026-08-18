import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  fetchCategories,
  addProduct,
  editProduct,
  removeProduct
} from '../redux/slices/productSlice';
import Spinner from '../components/Spinner';
import '../styles/AdminDashboard.css';

const empty = { title: '', description: '', price: '', category: '', image: '', stock: '' };

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { list: products, categories, loading } = useSelector((state) => state.products);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    dispatch(fetchProducts({}));
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleEdit = (product) => {
    setEditing(product._id);
    setForm({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) dispatch(removeProduct(id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const data = { ...form, price: Number(form.price), stock: Number(form.stock) };
    let result;
    if (editing) {
      result = await dispatch(editProduct({ id: editing, data }));
    } else {
      result = await dispatch(addProduct(data));
    }
    if (addProduct.fulfilled.match(result) || editProduct.fulfilled.match(result)) {
      setShowForm(false);
      setEditing(null);
      setForm(empty);
    } else {
      setFormError(result.payload || 'Failed to save product');
    }
  };

  const handleCancel = () => { setShowForm(false); setEditing(null); setForm(empty); setFormError(''); };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>Product Management</h2>
        <button className="btn-primary" onClick={() => { setShowForm(true); setEditing(null); setForm(empty); }}>
          + Add Product
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="product-form">
            <h3>{editing ? 'Edit Product' : 'Add Product'}</h3>
            {formError && <p className="error-msg">{formError}</p>}
            <form onSubmit={handleSubmit}>
              <input name="title" placeholder="Title *" value={form.title} onChange={handleChange} required />
              <textarea name="description" placeholder="Description *" value={form.description} onChange={handleChange} required />
              <input name="price" type="number" placeholder="Price *" value={form.price} onChange={handleChange} required min="0" step="0.01" />
              <input name="category" placeholder="Category *" value={form.category} onChange={handleChange} list="categories-list" required />
              <datalist id="categories-list">
                {categories.map((c) => <option key={c} value={c} />)}
              </datalist>
              <input name="image" placeholder="Image URL *" value={form.image} onChange={handleChange} required />
              <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} min="0" />
              <div className="form-actions">
                <button type="submit" className="btn-primary">{editing ? 'Update' : 'Create'}</button>
                <button type="button" className="btn-secondary" onClick={handleCancel}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? <Spinner /> : (
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th><th>Title</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td><img src={p.image} alt={p.title} className="table-product-img" /></td>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.stock}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
