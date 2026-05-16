import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="glass animate-fade-in" style={{ 
      borderRadius: '1.25rem', 
      overflow: 'hidden', 
      transition: 'var(--transition)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Link to={`/product/${product._id}`} style={{ display: 'block', height: '200px', overflow: 'hidden' }}>
        <img 
          src={product.image || 'https://via.placeholder.com/400x300'} 
          alt={product.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        />
      </Link>
      
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase' }}>
            {product.category}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#fbbf24' }}>
            <Star size={14} fill="#fbbf24" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>{product.averageRating || 4.5}</span>
          </div>
        </div>
        
        <Link to={`/product/${product._id}`}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', height: '2.8rem', overflow: 'hidden' }}>{product.name}</h3>
        </Link>
        
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)' }}>
            ${product.price}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="btn btn-primary" 
            style={{ padding: '0.6rem', borderRadius: '0.5rem' }}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
