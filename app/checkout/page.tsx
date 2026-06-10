"use client";

import { useState } from "react";
import { Button, Field, Input, Textarea } from "@/components/ui";

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        shippingName: String(formData.get("shippingName") ?? ""),
        shippingAddress: String(formData.get("shippingAddress") ?? "")
      })
    });
    setLoading(false);
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      setError(body?.error ?? "Checkout failed");
      return;
    }
    window.location.href = body.url;
  }

  return (
    <section className="container-page grid min-h-[70vh] place-items-center py-10">
      <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black tracking-tight">Checkout</h1>
        <p className="mt-2 text-sm text-zinc-600">Enter shipping details, then continue to Stripe.</p>
        <form action={submit} className="mt-6 grid gap-4">
          <Field label="Shipping name">
            <Input name="shippingName" required minLength={2} />
          </Field>
          <Field label="Shipping address">
            <Textarea name="shippingAddress" required minLength={8} />
          </Field>
          {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
          <Button disabled={loading}>{loading ? "Creating session..." : "Pay with Stripe"}</Button>
        </form>
      </div>
    </section>
  );
}
