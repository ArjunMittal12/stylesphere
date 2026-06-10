import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Sparkles, UserPlus } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, categories] = await Promise.all([
    prisma.product.findMany({ where: { featured: true }, include: { category: true }, take: 8 }),
    prisma.category.findMany({ include: { _count: { select: { products: true } } } })
  ]);

  return (
    <div>
      <section className="bg-white">
        <div className="container-page grid min-h-[540px] items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-clay">New season edit</p>
            <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-ink md:text-7xl">StyleSphere</h1>
            <p className="mt-5 text-lg leading-8 text-zinc-600">
              Elevated wardrobe staples, expressive occasion pieces, and smart checkout in one full-stack storefront.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-700">
                <ShoppingBag className="h-4 w-4" />
                Shop collection
              </Link>
              <Link href="/products?category=outerwear" className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-zinc-500">
                <Sparkles className="h-4 w-4" />
                New outerwear
              </Link>
              <Link href="/wishlist" className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-zinc-500">
                <Heart className="h-4 w-4" />
                Saved picks
              </Link>
              <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-md bg-clay px-6 py-3 text-sm font-semibold text-white hover:bg-[#984f40]">
                <UserPlus className="h-4 w-4" />
                Join StyleSphere
              </Link>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-zinc-100 shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=80"
              alt="Styled clothing editorial"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-moss">Featured</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Fresh arrivals</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold underline">
            View all
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-linen py-14">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-black tracking-tight">Shop by category</h2>
            <div className="flex flex-wrap gap-2">
              <Link href="/products?category=tops" className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-zinc-200 hover:ring-zinc-400">Tops</Link>
              <Link href="/products?category=activewear" className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-zinc-200 hover:ring-zinc-400">Activewear</Link>
              <Link href="/products?category=accessories" className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-zinc-200 hover:ring-zinc-400">Accessories</Link>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                href={`/products?category=${category.slug}`}
                key={category.id}
                className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <p className="text-xl font-bold">{category.name}</p>
                <p className="mt-2 text-sm text-zinc-600">{category.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-clay">
                  {category._count.products} pieces
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
