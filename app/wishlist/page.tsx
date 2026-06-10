"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";

type WishlistItem = {
  id: string;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: string[];
    category: { name: string };
  };
};

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [message, setMessage] = useState("Loading wishlist...");

  useEffect(() => {
    fetch("/api/wishlist")
      .then(async (response) => {
        if (response.status === 401) {
          setMessage("Please log in to view your wishlist.");
          return;
        }
        const body = await response.json();
        setItems(body.items ?? []);
        setMessage("");
      })
      .catch(() => setMessage("Could not load wishlist."));
  }, []);

  return (
    <section className="container-page py-10">
      <h1 className="text-4xl font-black tracking-tight">Wishlist</h1>
      {message ? (
        <div className="mt-8 rounded-lg bg-white p-8 text-zinc-600">
          <p>{message}</p>
          {message.includes("log in") ? <Link href="/login" className="mt-4 inline-block font-semibold underline">Log in</Link> : null}
        </div>
      ) : null}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <ProductCard key={item.id} product={item.product} />
        ))}
      </div>
      {!message && items.length === 0 ? <p className="mt-8 rounded-lg bg-white p-8 text-center text-zinc-600">No saved products yet.</p> : null}
    </section>
  );
}
