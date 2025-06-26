import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData);
    };
    fetchOrders();
  }, []);

  // Filter orders based on search query
  const filteredOrders = orders.filter(order => {
    const orderText = order.items.map(item => item.name).join(' ').toLowerCase()
      + ' ' + (order.notes || '').toLowerCase();
    return orderText.includes(search.toLowerCase());
  });

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Admin Dashboard</h1>

      <input
        type="text"
        placeholder="Search orders by item name or notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
      />

      {filteredOrders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        filteredOrders.map(order => (
          <div key={order.id} style={{ marginBottom: '1rem', border: '1px solid #ccc', padding: '1rem' }}>
            <h2>Order ID: {order.id}</h2>
            {order.items.map((item, idx) => (
              <div key={idx}>
                <strong>{item.name}</strong> — Qty: {item.quantity}<br />
                Notes: {item.notes || 'None'}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDashboard;
