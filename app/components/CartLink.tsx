"use client";

import Link from "next/link";
import { useCart } from "@/app/cart/CartContext";

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
    >
      Cart
      {count > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-medium text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
