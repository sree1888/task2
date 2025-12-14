'use client';

import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

// Products with images
const products = [
  {
    id: 1,
    name: "Smartphone",
    price: 299,
    image: "https://via.placeholder.com/300x200?text=Smartphone",
  },
  {
    id: 2,
    name: "Laptop",
    price: 899,
    image: "https://via.placeholder.com/300x200?text=Laptop",
  },
  {
    id: 3,
    name: "Headphones",
    price: 49,
    image: "https://via.placeholder.com/300x200?text=Headphones",
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 149,
    image: "https://via.placeholder.com/300x200?text=Smartwatch",
  },
  {
    id: 5,
    name: "Camera",
    price: 499,
    image: "https://via.placeholder.com/300x200?text=Camera",
  },
  {
    id: 6,
    name: "Tablet",
    price: 199,
    image: "https://via.placeholder.com/300x200?text=Tablet",
  },
];

export default function ProductList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-xl shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-2xl"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-2 text-purple-700">{product.name}</h3>
            <p className="text-gray-700 font-semibold mb-4">${product.price}</p>
            <button
              className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white py-2 px-4 rounded-xl hover:from-purple-700 hover:to-blue-600 transition"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
