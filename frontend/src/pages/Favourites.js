import React, { useEffect, useState } from 'react';

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favourites') || '[]');
    setFavourites(favs);
  }, []);

  const removeFavourite = (index) => {
    const updated = [...favourites];
    updated.splice(index, 1);
    setFavourites(updated);
    localStorage.setItem('favourites', JSON.stringify(updated));
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Your Favourites</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {favourites.length === 0 && <p>No favourites yet.</p>}
        {favourites.map((p, i) => (
          <div key={i} className="border rounded-lg p-2 relative bg-[#23272f] shadow-lg">
            <button
              onClick={() => removeFavourite(i)}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-red-700 transition"
              title="Remove from favourites"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img src={`http://localhost:5000/uploads/${p.image}`} alt={p.title} className="w-full h-48 object-cover rounded mb-2" />
            <h2 className="font-semibold mt-2 text-white">{p.title}</h2>
            <p className="text-blue-400 font-bold">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Favourites;
