import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ onCartClick, isAdmin, isLoggedIn, onLogout, userEmail }) {
  return (
    <nav className="sticky top-0 z-50 bg-white backdrop-blur-md shadow-lg px-6 py-3 flex items-center justify-between border-b border-blue-100">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-3xl font-extrabold text-blue-700 tracking-tight drop-shadow">WrapLab</Link>
        <div className="hidden md:flex gap-4">
          <Link to="/" className="text-slate-700 hover:text-blue-600 font-medium transition">Home</Link>
          <Link to="/products" className="text-slate-700 hover:text-blue-600 font-medium transition">Products</Link>
          <Link to="/contact" className="text-slate-700 hover:text-blue-600 font-medium transition">Contact</Link>
          <Link to="/favourites" className="text-slate-700 hover:text-blue-600 font-medium transition">Favourites</Link>
          {isAdmin && <Link to="/admin" className="text-slate-700 hover:text-blue-600 font-medium transition">Admin</Link>}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {isLoggedIn && <span className="font-semibold text-blue-700 hidden sm:inline">{userEmail}</span>}
        <button onClick={onCartClick} className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition">Cart</button>
        {isLoggedIn ? (
          <button onClick={onLogout} className="bg-slate-200 text-blue-700 px-4 py-2 rounded-xl shadow hover:bg-blue-50 transition">Logout</button>
        ) : (
          <>
            <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition">Login</Link>
            <Link to="/signup" className="bg-slate-200 text-blue-700 px-4 py-2 rounded-xl shadow hover:bg-blue-50 transition">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
