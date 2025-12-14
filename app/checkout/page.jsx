'use client';

import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function CheckoutPage() {
  const { cartItems, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    alert("Order placed successfully!");
    clearCart();
  };

  if (cartItems.length === 0) {
    return <h2 className="text-2xl text-center mt-10">Your cart is empty.</h2>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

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
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-between items-center">
        <p className="text-xl font-bold">Total: ${totalPrice}</p>
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          onClick={handleCheckout}
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
