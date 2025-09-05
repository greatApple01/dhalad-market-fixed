import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({p}){
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <div className="h-40 flex items-center justify-center mb-4">
        <img src={p.images?.[0] || 'https://via.placeholder.com/200'} alt={p.title} className="max-h-36 object-contain"/>
      </div>
      <h3 className="font-semibold">{p.title}</h3>
      <p className="text-sm text-gray-500">{p.brand} • {p.category}</p>
      <div className="mt-auto flex items-center justify-between">
        <div className="text-lg font-bold">${p.price.toFixed(2)}</div>
        <Link to={'/products/' + p._id} className="text-sm text-indigo-600">View</Link>
      </div>
    </div>
  );
}
