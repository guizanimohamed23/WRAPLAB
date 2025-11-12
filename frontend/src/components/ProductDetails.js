import React, { useState } from 'react';
import { useCart } from './CartContext';

function ProductDetails({ product, onClose }) {
  const { addToCart } = useCart();
  const [selectedBrand, setSelectedBrand] = useState(null);

  if (!product) return null;

  const addToFavourites = () => {
    const favs = JSON.parse(localStorage.getItem('favourites') || '[]');
    if (!favs.find(f => f.id === product.id)) {
      favs.push(product);
      localStorage.setItem('favourites', JSON.stringify(favs));
    }
    onClose();
  };

  // Show design and mockup side by side, overlay design on mockup
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-3xl w-full relative flex flex-col md:flex-row gap-10 items-center">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-black text-2xl">&times;</button>
        <div className="flex-1 flex flex-col items-center w-full">
          <div className="bg-gradient-to-br from-gray-50 to-gray-200 rounded-xl shadow-md border mb-4 flex items-center justify-center w-64 h-64">
            <img src={`http://localhost:5000/uploads/${product.image}`} alt={product.title} className="object-contain w-56 h-56 rounded-lg" />
          </div>
          <h2 className="text-2xl font-bold mb-1 text-center">{product.title}</h2>
          <p className="mb-1 text-center text-gray-600">Category: {product.category}</p>
          <p className="mb-4 font-semibold text-center">${product.price}</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full mb-2 transition" onClick={() => { addToCart(product); onClose(); }}>Add to Cart</button>
          <button className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 w-full transition" onClick={addToFavourites}>Add to Favourites</button>
        </div>
        <div className="flex-1 flex flex-col items-center w-full">
          <div className="bg-gradient-to-br from-gray-50 to-gray-200 rounded-xl shadow-md border flex items-center justify-center w-[420px] h-[320px] max-w-full">
            <img
              src={`http://localhost:5000/uploads/${product.mockup_image ? product.mockup_image : product.image}`}
              alt={product.title}
              className="object-contain w-[380px] h-[260px] rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
