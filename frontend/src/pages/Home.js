import React, { useEffect, useState } from 'react';
import ProductDetails from '../components/ProductDetails';

function Home() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [heroProduct, setHeroProduct] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        if (data.length > 0) {
          const randomIndex = Math.floor(Math.random() * data.length);
          setHeroProduct(data[randomIndex]);
        }
      });
  }, []);

  // Carousel logic
  const visibleProducts = products.slice(carouselIndex, carouselIndex + 3);
  const canGoLeft = carouselIndex > 0;
  const canGoRight = carouselIndex + 3 < products.length;

  const handlePrev = () => {
    setCarouselIndex(i => (i - 1 + products.length) % products.length);
  };
  const handleNext = () => {
    setCarouselIndex(i => (i + 1) % products.length);
  };

  // Auto-rotate every 3 seconds
  useEffect(() => {
    if (products.length <= 3) return;
    const interval = setInterval(() => {
      setCarouselIndex(i => {
        if (i + 3 >= products.length) {
          return 0;
        }
        return i + 1;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [products]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-500 via-slate-300 to-white text-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4 bg-blue-100 text-blue-800 border-blue-200 inline-block px-3 py-1 rounded-full font-semibold text-sm">Premium Quality • Affordable Prices</div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Custom PC Wrap Covers That Make Your Setup <span className="text-blue-500">Stand Out</span>
              </h1>
              <p className="text-xl mb-8 text-slate-700">
                Transform your laptop or PC with our high-quality custom wrap covers. Professional designs, premium materials, unbeatable prices starting from just $1.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/products" className="bg-blue-600 text-white hover:bg-blue-700 font-semibold px-6 py-3 rounded-lg text-lg text-center transition">Browse Our Designs</a>
                <a href="/contact" className="border border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent font-semibold px-6 py-3 rounded-lg text-lg text-center transition">Request Custom Design</a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-100 backdrop-blur-sm rounded-2xl p-8">
                <img
                  src={heroProduct ? `http://localhost:5000/uploads/${heroProduct.mockup_image || heroProduct.image}` : '/placeholder.svg'}
                  alt="Custom PC Wrap Showcase"
                  className="rounded-lg shadow-2xl w-[600px] h-[400px] object-cover max-w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Featured Work</h2>
            <p className="text-xl text-gray-600">Check out some of our most popular custom PC wrap designs</p>
          </div>
          <div className="relative flex items-center justify-center mb-12">
            <button
              onClick={handlePrev}
              disabled={!canGoLeft && products.length <= 3}
              className="absolute left-0 z-10 bg-white border shadow rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-blue-100 transition"
              aria-label="Previous"
            >
              &#8592;
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              {visibleProducts.map((p) => (
                <div key={p.id} className="overflow-hidden hover:shadow-xl transition-shadow group bg-white rounded-2xl border flex flex-col cursor-pointer" onClick={() => setSelectedProduct(p)}>
                  <div className="relative">
                    <img
                      src={`http://localhost:5000/uploads/${p.image}`}
                      alt={p.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-2xl"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/90 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold border">{p.category}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-semibold">{p.title}</h3>
                      <span className="text-2xl font-bold text-blue-600">${p.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Add to Cart</button>
                      <button className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition" title="Add to Favourites">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={handleNext}
              disabled={!canGoRight && products.length <= 3}
              className="absolute right-0 z-10 bg-white border shadow rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-blue-100 transition"
              aria-label="Next"
            >
              &#8594;
            </button>
          </div>
          <div className="text-center">
            <a href="/products" className="inline-block px-8 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition text-lg">View All Designs</a>
          </div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Device?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of satisfied customers who've upgraded their setup with our premium wraps. Get started today
            with prices from just $1!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg text-lg text-center transition">Browse Designs</a>
            <a href="/contact" className="border border-white text-white hover:bg-white/10 bg-transparent font-semibold px-6 py-3 rounded-lg text-lg text-center transition">Request Custom Quote</a>
          </div>
        </div>
      </section>
      <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
export default Home;
