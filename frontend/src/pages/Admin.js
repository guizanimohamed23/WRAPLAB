import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: '', image: '', mockup_image: '', category: '', price: '' });
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:5000/api/products');
    setProducts(res.data);
  };
  useEffect(() => { fetchProducts(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:5000/api/products/${editId}`, form);
    } else {
      await axios.post('http://localhost:5000/api/products', form);
    }
    setForm({ title: '', image: '', mockup_image: '', category: '', price: '' });
    setEditId(null);
    fetchProducts();
  };

  const handleEdit = p => {
    setForm({ title: p.title, image: p.image, mockup_image: p.mockup_image, category: p.category, price: p.price });
    setEditId(p.id);
  };

  const handleDelete = async id => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Admin Panel</h1>
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-2">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="p-2 border" required />
        <input name="image" placeholder="Design image filename" value={form.image} onChange={handleChange} className="p-2 border" required />
        <input name="mockup_image" placeholder="Mockup image filename" value={form.mockup_image} onChange={handleChange} className="p-2 border" required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="p-2 border" required />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} className="p-2 border" required />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded col-span-3">{editId ? 'Update' : 'Add'} Product</button>
      </form>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Title</th>
            <th className="border p-2">Design</th>
            <th className="border p-2">Mockup</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="border p-2">{p.title}</td>
              <td className="border p-2"><img src={`http://localhost:5000/uploads/${p.image}`} alt={p.title} className="w-16 h-12 object-cover rounded" /></td>
              <td className="border p-2"><img src={`http://localhost:5000/uploads/${p.mockup_image}`} alt={p.title + ' mockup'} className="w-16 h-12 object-cover rounded" /></td>
              <td className="border p-2">{p.category}</td>
              <td className="border p-2">${p.price}</td>
              <td className="border p-2">
                <button onClick={() => handleEdit(p)} className="mr-2 text-blue-600">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;
