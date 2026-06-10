"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { Button, Select } from "@/components/ui";

export function ProductActions({ productId, sizes }: { productId: string; sizes: string[] }) {
  const router = useRouter();
  const [size, setSize] = useState(sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function addToCart() {
    setLoading(true);
    setMessage("");
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, size, quantity })
    });
    setLoading(false);
    if (response.status === 401) {
      router.push("/login");
      return;
    }
    setMessage(response.ok ? "Added to cart." : "Could not add this item.");
    router.refresh();
  }

  async function toggleWishlist() {
    const response = await fetch("/api/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId })
    });
    if (response.status === 401) {
      router.push("/login");
      return;
    }
    setMessage(response.ok ? "Wishlist updated." : "Could not update wishlist.");
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Size
          <Select value={size} onChange={(event) => setSize(event.target.value)}>
            {sizes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Quantity
          <Select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))}>
            {Array.from({ length: 10 }, (_, index) => index + 1).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={addToCart} disabled={loading} className="flex-1">
          <ShoppingBag className="h-4 w-4" />
          {loading ? "Adding..." : "Add to cart"}
        </Button>
        <Button type="button" variant="secondary" onClick={toggleWishlist}>
          <Heart className="h-4 w-4" />
          Wishlist
        </Button>
      </div>
      {message ? <p className="text-sm text-moss">{message}</p> : null}
    </div>
  );
}
