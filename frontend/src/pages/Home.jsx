import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products', err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="container animate-fade-in">
      <div className="glass" style={{ padding: '4rem', borderRadius: '2rem', textAlign: 'center', marginTop: '1rem', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #fff, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Next Gen E-Commerce
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Experience the future of online shopping with NovaMart. Premium products, seamless checkout, and world-class design.
        </p>
      </div>

      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Featured Products</h2>
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading products...</div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '2rem' 
        }}>
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product._id} product={product} addToCart={addToCart} />
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No products found. Start by adding some from the admin panel!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
