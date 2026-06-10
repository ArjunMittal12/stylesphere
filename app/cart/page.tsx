"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button, Select } from "@/components/ui";
import { formatCurrency } from "@/lib/format";

type CartItem = {
  id: string;
  size: string;
  quantity: number;
  product: {
    name: string;
    slug: string;
    price: number;
    images: string[];
  };
};

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCart() {
    setLoading(true);
    const response = await fetch("/api/cart");
    setLoading(false);
    if (response.status === 401) {
      setError("Please log in to view your cart.");
      return;
    }
    const body = await response.json();
    setItems(body.items ?? []);
  }

  useEffect(() => {
    loadCart();
  }, []);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [items]);

  async function updateQuantity(id: string, quantity: number) {
    await fetch(`/api/cart/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity })
    });
    setItems((current) => current.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }

  async function remove(id: string) {
    await fetch(`/api/cart/${id}`, { method: "DELETE" });
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <section className="container-page py-10">
      <h1 className="text-4xl font-black tracking-tight">Cart</h1>
      {loading ? <p className="mt-8 text-zinc-600">Loading cart...</p> : null}
      {error ? (
        <div className="mt-8 rounded-lg bg-white p-8">
          <p className="text-zinc-700">{error}</p>
          <Link href="/login" className="mt-4 inline-block rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white">
            Log in
          </Link>
        </div>
      ) : null}
      {!loading && !error ? (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="grid gap-4">
            {items.map((item) => (
              <div key={item.id} className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4 sm:grid-cols-[120px_1fr_auto]">
                <div className="relative aspect-square overflow-hidden rounded-md bg-zinc-100">
                  <Image src={item.product.images[0]} alt={item.product.name} fill sizes="120px" className="object-cover" />
                </div>
                <div>
                  <Link href={`/products/${item.product.slug}`} className="font-bold hover:underline">
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-sm text-zinc-600">Size {item.size}</p>
                  <p className="mt-2 font-semibold">{formatCurrency(item.product.price)}</p>
                  <div className="mt-3 w-28">
                    <Select value={item.quantity} onChange={(event) => updateQuantity(item.id, Number(event.target.value))}>
                      {Array.from({ length: 10 }, (_, index) => index + 1).map((quantity) => (
                        <option key={quantity} value={quantity}>
                          {quantity}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
                <button aria-label="Remove item" onClick={() => remove(item.id)} className="grid h-10 w-10 place-items-center rounded-md border border-zinc-200 hover:bg-zinc-50">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            {items.length === 0 ? <p className="rounded-lg bg-white p-8 text-center text-zinc-600">Your cart is empty.</p> : null}
          </div>
          <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-5">
            <h2 className="text-xl font-black">Order summary</h2>
            <div className="mt-4 flex justify-between border-t border-zinc-200 pt-4 font-bold">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <Link href="/checkout" className="mt-5 block rounded-md bg-ink px-5 py-3 text-center text-sm font-semibold text-white">
              Checkout
            </Link>
          </aside>
        </div>
      ) : null}
    </section>
  );
}
