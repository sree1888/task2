'use client';

import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  if (cartItems.length === 0) {
    return <h2 className="text-2xl text-center mt-10">Your cart is empty.</h2>;
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <ul className="space-y-4">
        {cartItems.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center border p-4 rounded"
          >
            <div>
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p>Price: ${item.price}</p>
            </div>
            <button
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-between items-center">
        <p className="text-xl font-bold">Total: ${totalPrice}</p>
        <div className="space-x-4">
          <button
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={clearCart}
          >
            Clear Cart
          </button>
          <a
            href="/checkout"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Checkout
          </a>
        </div>
      </div>
    </div>
  );
}
