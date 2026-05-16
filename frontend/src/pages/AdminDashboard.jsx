import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Plus, Trash2, Edit, ShoppingBag, LayoutDashboard } from 'lucide-react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');

  const token = localStorage.getItem('token');

  const fetchData = async () => {
    try {
      const { data: pData } = await axios.get('http://localhost:5000/api/products');
      const { data: oData } = await axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(pData.data);
      setOrders(oData.data);
      setLoading(false);
    } catch (err) {
      console.error('Data fetch failed', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addProductHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', {
        name, price, description, category, stock
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowAddForm(false);
      fetchData();
    } catch (err) {
      alert('Failed to add product');
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchData();
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <div className="container animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><LayoutDashboard /> Admin Dashboard</h1>
        <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-primary">
          <Plus size={20} /> Add Product
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={addProductHandler} className="glass" style={{ padding: '2rem', borderRadius: '1.5rem', marginBottom: '3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div style={{ gridColumn: '1 / -1' }}><h2 style={{ fontSize: '1.25rem' }}>Add New Product</h2></div>
          <input className="glass" style={{ padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }} placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="glass" style={{ padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }} placeholder="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <input className="glass" style={{ padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }} placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
          <input className="glass" style={{ padding: '0.8rem', borderRadius: '0.75rem', color: 'white' }} placeholder="Stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
          <textarea className="glass" style={{ padding: '0.8rem', borderRadius: '0.75rem', color: 'white', gridColumn: '1 / -1', minHeight: '100px' }} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
          <button type="submit" className="btn btn-primary" style={{ gridColumn: '1 / -1' }}>Create Product</button>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}><Package /> Products ({products.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {products.map(p => (
              <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                <span>{p.name}</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => deleteHandler(p._id)} style={{ color: 'var(--danger)', background: 'transparent' }}><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}><ShoppingBag /> Recent Orders ({orders.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {orders.map(o => (
              <div key={o._id} style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600' }}>#{o._id.substring(18)}</span>
                  <span style={{ color: 'var(--accent)' }}>${o.totalPrice.toFixed(2)}</span>
                </div>
                <div style={{ color: 'var(--text-muted)' }}>{o.user?.name || 'Guest'} • {o.orderItems.length} items</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
