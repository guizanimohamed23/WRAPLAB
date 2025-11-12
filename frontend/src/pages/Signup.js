import React, { useState } from 'react';
import axios from 'axios';

function Signup() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      setSuccess('Registration successful! You can now log in.');
      setError('');
    } catch (err) {
      setError('Registration failed. Email may already be in use.');
      setSuccess('');
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-2">Sign Up</h1>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <input name="email" placeholder="Email" onChange={handleChange} className="mb-2 p-2 border" required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="mb-2 p-2 border" required />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Sign Up</button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
        {success && <p className="text-green-600 mt-2">{success}</p>}
      </form>
    </div>
  );
}
export default Signup;
