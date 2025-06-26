import React, { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import TestItems from "./TestItems";
import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import CustomerOrderForm from './pages/CustomerOrderForm';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';


function App() {
  useEffect(() => {
    const addTestDoc = async () => {
      try {
        await addDoc(collection(db, 'testCollection'), {
          message: 'Hello Firestore!',
          timestamp: new Date(),
        });
        console.log('Test document added!');
      } catch (e) {
        console.error('Error adding document: ', e);
      }
    };

    addTestDoc();
  }, []);

  return (
    <div><div>
      <h1>Digital Order Form</h1>
    </div>

    <Router>
      <Routes>
        <Route path="/" element={<CustomerOrderForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
