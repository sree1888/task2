import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="flex justify-between p-4 bg-black text-white">
      <Link href="/">Store</Link>
      <Link href="/cart">Cart ({cart.length})</Link>
    </nav>
  );
}
