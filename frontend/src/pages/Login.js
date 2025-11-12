import React, { useState } from 'react';
import axios from 'axios';

function Login({ setIsLoggedIn, setIsAdmin, setUserEmail }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setError('');
      // Decode token to get user info
      const payload = JSON.parse(atob(res.data.token.split('.')[1]));
      setIsLoggedIn(true);
      setIsAdmin(payload.is_admin === 1 || payload.is_admin === true);
      setUserEmail(form.email);
      if (form.email === 'med@gmail.com' && form.password === 'med') {
        window.location.href = '/admin';
      } else {
        window.location.href = '/products';
      }
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-2">Sign In</h1>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <input name="email" placeholder="Email" onChange={handleChange} className="mb-2 p-2 border" required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="mb-2 p-2 border" required />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Sign In</button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
}
export default Login;
