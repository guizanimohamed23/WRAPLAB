"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Filter, Star, ShoppingCart, Eye } from "lucide-react";
import ProductDetails from "../components/ProductDetails";

function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(
        `http://localhost:5000/api/products${
          category ? "?category=" + category : ""
        }`
      )
      .then((res) => {
        setProducts(res.data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, [category]);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [
    { value: "", label: "All Categories", color: "bg-slate-100" },
    { value: "anime", label: "Anime", color: "bg-pink-100" },
    { value: "minimalist", label: "Minimalist", color: "bg-blue-100" },
    { value: "series", label: "Series", color: "bg-purple-100" },
    { value: "games", label: "Games", color: "bg-green-100" },
    { value: "others", label: "Others", color: "bg-orange-100" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative px-6 py-16 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Laptop Wraps
            </h1>
            <p className="mt-6 text-lg leading-8 text-purple-100">
              Transform your laptop with our premium collection of stunning wraps.
              From anime to minimalist designs, find your perfect style.
            </p>
            <div className="mt-8 flex justify-center">
              <span className="px-4 py-2 text-sm font-medium rounded-full bg-slate-200 text-slate-700">
                {filteredProducts.length} Products Available
              </span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter Section */}
        <div className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-6">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Search */}
              <div className="relative flex-1 w-full lg:max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search for your perfect wrap..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-12 border border-slate-200 focus:border-purple-500 focus:ring-purple-500 rounded-xl w-full"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-3">
                <Filter className="text-slate-500 h-5 w-5" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-48 h-12 rounded-xl border border-slate-200 px-3"
                >
                  {categories.map((cat) => (
                    <option
                      key={cat.value}
                      value={cat.value}
                      className={cat.color}
                    >
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-slate-200 rounded-2xl h-64 mb-4"></div>
                <div className="bg-slate-200 rounded h-4 mb-2"></div>
                <div className="bg-slate-200 rounded h-4 w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-purple-200"
              >
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-100 to-slate-200">
                  <img
                    src={`http://localhost:5000/uploads/${product.image}`}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 flex gap-3">
                      <button
                        className="rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg px-3 py-2 text-sm flex items-center"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                      <button className="rounded-full bg-purple-600 hover:bg-purple-700 shadow-lg px-3 py-2 text-sm flex items-center">
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 text-slate-700 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold border">
                      {product.category || "Featured"}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="font-semibold text-slate-900 text-lg mb-2 line-clamp-2 group-hover:text-purple-700 transition-colors">
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-purple-600">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-slate-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-slate-600">
                        {product.rating || "4.8"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-300 transition-all duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <Search className="h-12 w-12 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              No products found
            </h3>
            <p className="text-slate-600 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              className="border border-slate-300 rounded-lg px-4 py-2 text-slate-700 hover:bg-slate-100"
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      <ProductDetails
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default Products;
