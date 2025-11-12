import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './components/CartContext';
import { useState, useEffect } from 'react';

import Home from './pages/Home';
import Products from './pages/Products';
import Admin from './pages/Admin';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './components/Cart';
import Navbar from './components/Navbar';
import Favourites from './pages/Favourites';
import Footer from './components/Footer';

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  // Check token and user info on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Decode token to get user info (simple base64 decode for demo, use jwt-decode in real app)
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setIsAdmin(payload.is_admin === 1 || payload.is_admin === true);
        setUserEmail(payload.email || '');
      } catch {}
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setUserEmail('');
    localStorage.removeItem('token');
  };
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-white">
        <Router>
          <Navbar onCartClick={() => setCartOpen(true)} isAdmin={isAdmin} isLoggedIn={isLoggedIn} onLogout={handleLogout} userEmail={userEmail} />
          {cartOpen && <Cart onClose={() => setCartOpen(false)} />}
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setIsAdmin={setIsAdmin} setUserEmail={setUserEmail} />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/favourites" element={<Favourites />} />
            </Routes>
          </div>
          <Footer />
        </Router>
      </div>
    </CartProvider>
  );
}

export default App;
