import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_PRODUCTS, GET_CATEGORIES } from '../graphql/queries';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';

const HomePage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  const { data, loading } = useQuery(GET_PRODUCTS, {
    variables: { filter: { search: search || undefined, category: category || undefined, sort: sort || undefined } },
  });
  const { data: catData } = useQuery(GET_CATEGORIES);

  return (
    <div style={{ maxWidth: 1200, margin: '2rem auto', padding: '0 1rem' }}>
      <h1 style={{ textAlign: 'center', color: '#1a1a2e', marginBottom: '2rem' }}>Our Products</h1>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..."
          style={{ flex: 1, minWidth: 200, padding: '0.6rem 1rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '0.95rem' }} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}
          style={{ padding: '0.6rem 1rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '0.95rem' }}>
          <option value="">All Categories</option>
          {catData?.categories?.map((c: string) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}
          style={{ padding: '0.6rem 1rem', border: '1px solid #ddd', borderRadius: 6, fontSize: '0.95rem' }}>
          <option value="">Sort: Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
      {loading ? <Spinner /> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {data?.products?.map((p: Product) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default HomePage;
