import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import '../styles/HomePage.css';

const HomePage = () => {
  const dispatch = useDispatch();
  const { list: products, categories, loading } = useSelector((state) => state.products);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const handleFilter = (e) => {
    e.preventDefault();
    dispatch(fetchProducts({ search, category, minPrice, maxPrice, sort }));
  };

  const handleReset = () => {
    setSearch(''); setCategory(''); setMinPrice(''); setMaxPrice(''); setSort('');
    dispatch(fetchProducts({}));
  };

  return (
    <div className="home-page">
      <aside className="filter-sidebar">
        <h3>Filter Products</h3>
        <form onSubmit={handleFilter}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Min price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            min="0"
          />
          <input
            type="number"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min="0"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort: Latest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
          <button type="submit" className="btn-primary">Apply</button>
          <button type="button" className="btn-secondary" onClick={handleReset}>Reset</button>
        </form>
      </aside>
      <main className="product-grid-area">
        <h2>Products ({products.length})</h2>
        {loading ? (
          <Spinner />
        ) : products.length === 0 ? (
          <p className="no-products">No products found.</p>
        ) : (
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
