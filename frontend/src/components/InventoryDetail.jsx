import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import InventoryForm from './InventoryForm';

const InventoryDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    axios.get(`/api/inventory/${id}/`)
      .then(res => setItem(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!item) return <div>Loading...</div>;

  return (
    <div>
      <h2>{item.name}</h2>
      <p>Quantity: {item.quantity}</p>
      <Link to="/inventory">Back to list</Link>
      <InventoryForm initialData={item} onSuccess={() => {}} />
    </div>
  );
};

export default InventoryDetail;
