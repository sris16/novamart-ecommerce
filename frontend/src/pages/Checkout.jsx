import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cartItems, itemsPrice, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [isOrdered, setIsOrdered] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const token = localStorage.getItem('token');
    
    try {
      await axios.post('http://localhost:5000/api/orders', {
        orderItems: cartItems.map(item => ({
          name: item.name,
          qty: item.qty,
          image: item.image || 'no-image.jpg',
          price: item.price,
          product: item._id
        })),
        shippingAddress: { address, city, postalCode, country },
        totalPrice: itemsPrice
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setIsOrdered(true);
      clearCart();
    } catch (err) {
      console.error('Order placement failed', err);
      alert('Order failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (isOrdered) {
    return (
      <div className="container animate-fade-in" style={{ textAlign: 'center', padding: '5rem 0' }}>
        <div className="glass" style={{ padding: '4rem', borderRadius: '2rem', maxWidth: '600px', margin: '0 auto' }}>
          <CheckCircle size={80} style={{ color: 'var(--accent)', marginBottom: '2rem' }} />
          <h1 style={{ marginBottom: '1rem' }}>Order Placed!</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2.5rem' }}>Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem' }}>
        <form onSubmit={submitHandler} className="glass" style={{ padding: '2.5rem', borderRadius: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem' }}>
            <Truck /> Shipping Information
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Address</label>
              <input 
                className="glass" 
                style={{ width: '100%', padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }}
                placeholder="123 Street Name"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>City</label>
                <input 
                  className="glass" 
                  style={{ width: '100%', padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }}
                  placeholder="New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Postal Code</label>
                <input 
                  className="glass" 
                  style={{ width: '100%', padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }}
                  placeholder="10001"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Country</label>
              <input 
                className="glass" 
                style={{ width: '100%', padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }}
                placeholder="United States"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </div>
          </div>

          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', marginTop: '1rem' }}>
            <CreditCard /> Payment Method
          </h2>
          <div className="glass" style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--primary)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="radio" checked readOnly />
              <span>PayPal or Credit Card</span>
            </label>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ marginTop: '1.5rem', padding: '1rem', justifyContent: 'center' }}>
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </form>

        <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            {cartItems.map(item => (
              <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{item.qty}x {item.name}</span>
                <span>${(item.qty * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '800' }}>
            <span>Total</span>
            <span>${itemsPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
