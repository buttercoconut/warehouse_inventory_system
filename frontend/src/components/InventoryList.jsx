import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const InventoryList = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('/api/inventory/')
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Inventory List</h2>
      <Link to="/inventory/new">Add New Item</Link>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <Link to={`/inventory/${item.id}`}>{item.name}</Link> - {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InventoryList;
