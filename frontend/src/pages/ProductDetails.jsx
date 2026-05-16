import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching product', err);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading product...</div>;
  if (!product) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Product not found</div>;

  return (
    <div className="container animate-fade-in">
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        <ArrowLeft size={18} /> Back to Catalog
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        <div className="glass" style={{ borderRadius: '2rem', overflow: 'hidden', height: '500px' }}>
          <img 
            src={product.image || 'https://via.placeholder.com/600x500'} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div>
          <span style={{ color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.9rem' }}>{product.category}</span>
          <h1 style={{ fontSize: '3rem', margin: '0.5rem 0 1rem' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#fbbf24' }}>
              <Star size={20} fill="#fbbf24" />
              <Star size={20} fill="#fbbf24" />
              <Star size={20} fill="#fbbf24" />
              <Star size={20} fill="#fbbf24" />
              <Star size={20} fill="none" />
              <span style={{ color: 'var(--text-main)', marginLeft: '0.5rem', fontWeight: '600' }}>4.0 / 5.0</span>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>(128 Reviews)</span>
          </div>

          <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>${product.price}</div>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.8' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
            <button 
              onClick={() => addToCart(product)}
              className="btn btn-primary" 
              style={{ flex: 1, padding: '1.2rem', fontSize: '1.1rem', justifyContent: 'center' }}
            >
              <ShoppingCart size={22} /> Add to Cart
            </button>
            <button className="btn btn-outline" style={{ padding: '1.2rem' }}>
              ♥
            </button>
          </div>

          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Truck style={{ color: 'var(--primary)' }} />
              <div>
                <div style={{ fontWeight: '600' }}>Free Shipping</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>On orders over $100</div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--glass-border)' }}></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <ShieldCheck style={{ color: 'var(--accent)' }} />
              <div>
                <div style={{ fontWeight: '600' }}>Secure Checkout</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>100% money-back guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
