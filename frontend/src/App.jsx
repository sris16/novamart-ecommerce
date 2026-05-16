import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Navbar />
      <main style={{ padding: '2rem 0', minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

const Footer = () => (
  <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)', marginTop: '4rem' }}>
    <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
      <div>
        <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>NovaMart</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          The next generation of e-commerce. Premium products for a premium lifestyle.
        </p>
      </div>
      <div>
        <h4 style={{ marginBottom: '1.5rem' }}>Quick Links</h4>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </div>
      <div>
        <h4 style={{ marginBottom: '1.5rem' }}>Support</h4>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <li>Shipping Policy</li>
          <li>Returns & Refunds</li>
          <li>Terms of Service</li>
        </ul>
      </div>
      <div>
        <h4 style={{ marginBottom: '1.5rem' }}>Newsletter</h4>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input className="glass" style={{ padding: '0.6rem', borderRadius: '0.5rem', flex: 1, color: 'white' }} placeholder="Email" />
          <button className="btn btn-primary" style={{ padding: '0.6rem' }}>Join</button>
        </div>
      </div>
    </div>
    <div className="container" style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
      © 2026 NovaMart. All rights reserved.
    </div>
  </footer>
);

export default App;
