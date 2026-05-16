import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, itemsPrice, totalItems } = useCart();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    const user = localStorage.getItem('userInfo');
    if (user) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=checkout');
    }
  };

  return (
    <div className="container animate-fade-in">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2.5rem' }}>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="glass" style={{ padding: '4rem', borderRadius: '2rem', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Your cart is empty</h2>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={18} /> Start Shopping
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {cartItems.map((item) => (
              <div key={item._id} className="glass" style={{ padding: '1.5rem', borderRadius: '1.25rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <img 
                  src={item.image || 'https://via.placeholder.com/150'} 
                  alt={item.name} 
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '0.75rem' }}
                />
                
                <div style={{ flex: 1 }}>
                  <Link to={`/product/${item._id}`}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                  </Link>
                  <div style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.1rem' }}>${item.price}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '0.75rem' }}>
                  <button 
                    onClick={() => updateQty(item._id, item.qty - 1)}
                    disabled={item.qty <= 1}
                    style={{ background: 'transparent', color: 'white', opacity: item.qty <= 1 ? 0.3 : 1 }}
                  >
                    <Minus size={16} />
                  </button>
                  <span style={{ fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                  <button 
                    onClick={() => updateQty(item._id, item.qty + 1)}
                    style={{ background: 'transparent', color: 'white' }}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button 
                  onClick={() => removeFromCart(item._id)}
                  style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '0.5rem' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem', position: 'sticky', top: '100px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal ({totalItems} items)</span>
                <span>${itemsPrice.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Shipping</span>
                <span style={{ color: 'var(--accent)' }}>Free</span>
              </div>
              <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '0.5rem', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '800' }}>
                <span>Total</span>
                <span>${itemsPrice.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={checkoutHandler}
              className="btn btn-primary" 
              style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
            >
              <CreditCard size={20} /> Checkout
            </button>
            
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Link to="/" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
