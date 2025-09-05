import React, { useEffect, useState } from 'react';
import API from '../api.js';
export default function Products(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ API.get('/api/products').then(r=>setProducts(r.data)).catch(()=>{}); }, []);
  return <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">{products.map(p=> <div key={p._id} className="bg-white p-4 rounded shadow">{p.title} - ${p.price}</div>)}</div>
}
