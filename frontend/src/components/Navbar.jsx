import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">DHalad</Link>
        <div className="flex items-center space-x-4">
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/cart" className="hover:underline">Cart</Link>
          <Link to="/login" className="text-sm bg-indigo-600 text-white px-3 py-1 rounded">Login</Link>
        </div>
      </div>
    </nav>
  );
}
