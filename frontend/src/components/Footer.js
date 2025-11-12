import React from 'react';

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-6 mt-12 shadow-inner">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <div className="font-bold text-lg">WrapLab &copy; {new Date().getFullYear()}</div>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="mailto:wraplab2025@gmail.com" className="hover:underline">Contact Us</a>
          <a href="/favourites" className="hover:underline">Favourites</a>
          <a href="/products" className="hover:underline">Shop</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
