import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

function TestItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const querySnapshot = await getDocs(collection(db, "items"));
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setItems(data);
    };
    fetchItems();
  }, []);

  return (
    <div>
      <h2>Items from Firestore:</h2>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <strong>{item.name}</strong> (${item.price})<br />
            <img src={item.imageUrl} alt={item.name} width="100" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TestItems;
