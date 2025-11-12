import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    // Compose WhatsApp message
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    const whatsappUrl = `https://wa.me/21627964346?text=${text}`;
    window.open(whatsappUrl, '_blank');
    setSent(true);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Request a Custom Wrap</h1>
      {sent ? <p>Thank you! We'll get back to you soon.</p> : (
        <form onSubmit={handleSubmit} className="flex flex-col max-w-md">
          <input name="name" placeholder="Name" onChange={handleChange} className="mb-2 p-2 border" required />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} className="mb-2 p-2 border" required />
          <textarea name="message" placeholder="Message" onChange={handleChange} className="mb-2 p-2 border" required />
          <button type="submit" className="bg-green-500 text-white p-2 rounded">Send via WhatsApp</button>
        </form>
      )}
    </div>
  );
}
export default Contact;
