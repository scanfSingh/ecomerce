"use client";

import { useCart } from "@/app/cart/CartContext";
import type { Product } from "@/app/actions";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const id = product._id ?? "";

  const handleAdd = () => {
    addItem({
      productId: id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  };

  if (product.stock <= 0) {
    return (
      <button
        disabled
        className="w-full rounded-lg border border-slate-300 bg-slate-100 py-3 font-medium text-slate-500 cursor-not-allowed"
      >
        Out of stock
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="w-full rounded-lg bg-indigo-600 py-3 font-medium text-white transition hover:bg-indigo-700"
    >
      Add to cart
    </button>
  );
}
