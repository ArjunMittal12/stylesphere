"use client";

import { useEffect, useState } from "react";
import { PackagePlus, Save, Trash2 } from "lucide-react";
import { Button, Field, Input, Select, Textarea } from "@/components/ui";
import { formatCurrency } from "@/lib/format";

type Category = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  sizes: string[];
  inventory: number;
  featured: boolean;
  categoryId: string;
  category: { name: string };
};
type Order = {
  id: string;
  status: string;
  total: number;
  shippingName: string;
  shippingAddress: string;
  user: { name: string; email: string };
  items: { id: string; quantity: number; size: string; product: { name: string } }[];
};

const emptyProduct = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  images: "",
  sizes: "XS,S,M,L,XL",
  inventory: 0,
  featured: false,
  categoryId: ""
};

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyProduct);
  const [message, setMessage] = useState("Loading admin dashboard...");

  async function load() {
    const [productResponse, orderResponse, categoryResponse] = await Promise.all([
      fetch("/api/admin/products"),
      fetch("/api/admin/orders"),
      fetch("/api/categories")
    ]);

    if (productResponse.status === 403 || orderResponse.status === 403) {
      setMessage("Admin access required. Log in with the seeded admin account.");
      return;
    }

    const [productBody, orderBody, categoryBody] = await Promise.all([
      productResponse.json(),
      orderResponse.json(),
      categoryResponse.json()
    ]);
    setProducts(productBody.products ?? []);
    setOrders(orderBody.orders ?? []);
    setCategories(categoryBody.categories ?? []);
    setForm((current) => ({ ...current, categoryId: categoryBody.categories?.[0]?.id ?? "" }));
    setMessage("");
  }

  useEffect(() => {
    load().catch(() => setMessage("Could not load admin dashboard."));
  }, []);

  function productPayload(source: typeof form) {
    return {
      ...source,
      price: Math.round(Number(source.price)),
      inventory: Number(source.inventory),
      images: source.images.split("\n").map((item) => item.trim()).filter(Boolean),
      sizes: source.sizes.split(",").map((item) => item.trim()).filter(Boolean)
    };
  }

  async function createProduct(formData: FormData) {
    const next = {
      name: String(formData.get("name") ?? ""),
      slug: String(formData.get("slug") ?? ""),
      description: String(formData.get("description") ?? ""),
      price: Number(formData.get("price") ?? 0),
      images: String(formData.get("images") ?? ""),
      sizes: String(formData.get("sizes") ?? ""),
      inventory: Number(formData.get("inventory") ?? 0),
      featured: formData.get("featured") === "on",
      categoryId: String(formData.get("categoryId") ?? "")
    };
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productPayload(next))
    });
    setMessage(response.ok ? "Product created." : (await response.json()).error ?? "Could not create product.");
    if (response.ok) {
      await load();
    }
  }

  async function updateProduct(product: Product, data: Partial<Product>) {
    const response = await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    setMessage(response.ok ? "Product updated." : "Could not update product.");
    if (response.ok) {
      await load();
    }
  }

  async function deleteProduct(id: string) {
    const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setMessage(response.ok ? "Product deleted." : "Could not delete product.");
    if (response.ok) {
      setProducts((current) => current.filter((product) => product.id !== id));
    }
  }

  async function updateOrder(id: string, status: string) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
  }

  return (
    <section className="container-page py-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-clay">Operations</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">Admin dashboard</h1>
        </div>
        <p className="text-sm text-zinc-600">Seeded admin: admin@stylesphere.dev / admin12345</p>
      </div>

      {message ? <p className="mt-5 rounded-md bg-white px-4 py-3 text-sm text-zinc-700">{message}</p> : null}

      <div className="mt-8 grid gap-8 xl:grid-cols-[420px_1fr]">
        <form action={createProduct} className="h-fit rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-xl font-black">
            <PackagePlus className="h-5 w-5" />
            Add product
          </h2>
          <div className="mt-5 grid gap-4">
            <Field label="Name"><Input name="name" required /></Field>
            <Field label="Slug"><Input name="slug" required placeholder="linen-shirt" /></Field>
            <Field label="Description"><Textarea name="description" required /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Price in cents"><Input name="price" type="number" min={100} required /></Field>
              <Field label="Inventory"><Input name="inventory" type="number" min={0} required /></Field>
            </div>
            <Field label="Category">
              <Select name="categoryId" required>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </Select>
            </Field>
            <Field label="Image URLs, one per line"><Textarea name="images" required /></Field>
            <Field label="Sizes, comma separated"><Input name="sizes" defaultValue={form.sizes} required /></Field>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input name="featured" type="checkbox" className="h-4 w-4" />
              Featured product
            </label>
            <Button><Save className="h-4 w-4" />Create product</Button>
          </div>
        </form>

        <div className="grid gap-8">
          <section>
            <h2 className="text-2xl font-black">Products</h2>
            <div className="mt-4 overflow-hidden rounded-lg border border-zinc-200 bg-white">
              {products.map((product) => (
                <div key={product.id} className="grid gap-3 border-b border-zinc-200 p-4 last:border-b-0 lg:grid-cols-[1fr_120px_100px_110px_140px_110px] lg:items-center">
                  <div>
                    <Input
                      value={product.name}
                      onChange={(event) => setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, name: event.target.value } : item)))}
                      aria-label={`${product.name} name`}
                    />
                    <p className="text-sm text-zinc-600">{product.category.name} · {formatCurrency(product.price)}</p>
                  </div>
                  <Input
                    type="number"
                    value={product.price}
                    onChange={(event) => setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, price: Number(event.target.value) } : item)))}
                    aria-label={`${product.name} price`}
                  />
                  <Input
                    type="number"
                    value={product.inventory}
                    onChange={(event) => setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, inventory: Number(event.target.value) } : item)))}
                    aria-label={`${product.name} inventory`}
                  />
                  <label className="flex items-center justify-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={product.featured}
                      onChange={(event) => setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, featured: event.target.checked } : item)))}
                    />
                    Featured
                  </label>
                  <Button type="button" variant="secondary" onClick={() => updateProduct(product, { name: product.name, price: product.price, inventory: product.inventory, featured: product.featured })}>
                    <Save className="h-4 w-4" />Save
                  </Button>
                  <Button type="button" variant="ghost" onClick={() => deleteProduct(product.id)}>
                    <Trash2 className="h-4 w-4" />Delete
                  </Button>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black">Orders</h2>
            <div className="mt-4 grid gap-4">
              {orders.map((order) => (
                <article key={order.id} className="rounded-lg border border-zinc-200 bg-white p-4">
                  <div className="grid gap-3 md:grid-cols-[1fr_150px_180px] md:items-center">
                    <div>
                      <p className="font-bold">{order.user.name} · {formatCurrency(order.total)}</p>
                      <p className="text-sm text-zinc-600">{order.shippingName}, {order.shippingAddress}</p>
                    </div>
                    <Select value={order.status} onChange={(event) => updateOrder(order.id, event.target.value)}>
                      {["PENDING", "PAID", "FULFILLED", "CANCELLED"].map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </Select>
                    <p className="text-sm text-zinc-600">{order.items.length} line items</p>
                  </div>
                </article>
              ))}
              {orders.length === 0 ? <p className="rounded-lg bg-white p-8 text-center text-zinc-600">No orders yet.</p> : null}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
