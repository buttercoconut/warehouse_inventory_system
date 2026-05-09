import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const InventoryForm = ({ initialData = {}, onSuccess }) => {
  const [name, setName] = useState(initialData.name || '');
  const [quantity, setQuantity] = useState(initialData.quantity || 0);
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (initialData.id) {
        await axios.put(`/api/inventory/${initialData.id}/`, { name, quantity });
      } else {
        await axios.post('/api/inventory/', { name, quantity });
      }
      if (onSuccess) onSuccess();
      navigate('/inventory');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div>
        <label>Quantity:</label>
        <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} required />
      </div>
      <button type="submit">Save</button>
    </form>
  );
};

export default InventoryForm;
