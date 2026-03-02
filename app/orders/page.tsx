"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import type { Order } from "@/app/actions";

function OrdersContent() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email");
  const [email, setEmail] = useState(emailParam || "");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchOrders = async (emailToUse?: string) => {
    const e = emailToUse ?? email;
    if (!e.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/orders?email=${encodeURIComponent(e)}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      } else {
        setOrders([]);
      }
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (emailParam) fetchOrders(emailParam);
  }, [emailParam]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="orders-email" className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="orders-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <button
          type="button"
          onClick={() => fetchOrders()}
          disabled={loading || !email.trim()}
          className="rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Loading…" : "View orders"}
        </button>
      </div>
      {searched && (
        <>
          {orders.length === 0 && !loading && (
            <p className="text-slate-600">No orders found for this email.</p>
          )}
          {orders.length > 0 && (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order._id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-slate-900">
                      Order #{order._id?.slice(-8)}
                    </p>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {new Date(order.createdAt!).toLocaleString()} · ${order.total.toFixed(2)}
                  </p>
                  <ul className="mt-2 border-t border-slate-100 pt-2 text-sm text-slate-600">
                    {order.items.map((item, i) => (
                      <li key={i}>
                        {item.name} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <Link href="/" className="inline-block text-indigo-600 hover:underline">
        ← Back to products
      </Link>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<p className="text-slate-600">Loading…</p>}>
      <OrdersContent />
    </Suspense>
  );
}
