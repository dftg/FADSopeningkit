import React, { useEffect, useState } from 'react';
import itemsData from './items.json';
import { db } from '../firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
const auth = getAuth();
export { db, auth };

const CustomerOrderForm = () => {
  const [items, setItems] = useState([]);
  const [formState, setFormState] = useState({});

  useEffect(() => {
    setItems(itemsData);
  }, []);

  const handleInputChange = (id, field, value) => {
    setFormState(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const handleSubmit = async () => {
    const orderItems = items
      .map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: parseInt(formState[item.id]?.quantity || 0, 10),
        notes: formState[item.id]?.notes || ''
      }))
      .filter(item => item.quantity > 0);

    if (orderItems.length === 0) {
      alert("Please add at least one item to your order.");
      return;
    }

    try {
      await addDoc(collection(db, "orders"), {
        items: orderItems,
        createdAt: Timestamp.now()
      });
      alert("Order submitted successfully!");
      setFormState({});
    } catch (error) {
      console.error("Error submitting order: ", error);
      alert("There was an error submitting your order.");
    }
  };

  return (
    <div className="order-form">
      <h1>Place Your Order</h1>
      {items.map((item) => (
        <div key={item.id} style={{ border: '1px solid #ccc', margin: '1rem', padding: '1rem' }}>
          <h2>{item.name}</h2>
          <img
            src={item.image}
            alt={item.name}
            style={{ width: '200px', height: 'auto' }}
            onError={(e) => (e.target.style.display = 'none')}
          />
          <p>Category: {item.category}</p>
          <p>Price: ${item.price.toFixed(2)}</p>
          <label>
            Notes:
            <textarea
              rows="3"
              placeholder="Enter any customization..."
              value={formState[item.id]?.notes || ''}
              onChange={e => handleInputChange(item.id, 'notes', e.target.value)}
            />
          </label>
          <br />
          <label>
            Quantity:
            <input
              type="number"
              min="0"
              value={formState[item.id]?.quantity || 0}
              onChange={e => handleInputChange(item.id, 'quantity', e.target.value)}
            />
          </label>
        </div>
      ))}

      <button onClick={handleSubmit}>Submit Order</button>
    </div>
  );
};

export default CustomerOrderForm;
