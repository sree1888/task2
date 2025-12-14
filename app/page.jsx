'use client';

import React from "react";
import ProductList from "../components/ProductList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-500 shadow-md">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Mini E-Commerce</h1>
          <nav>
            <a
              href="/cart"
              className="text-white bg-white/20 hover:bg-white/40 px-4 py-2 rounded transition"
            >
              Cart
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-gray-800 mb-8">Products</h2>
        <ProductList />
      </main>
    </div>
  );
}
