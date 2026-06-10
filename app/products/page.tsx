import { ProductCard } from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";

type ProductsPageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export const dynamic = "force-dynamic";

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: {
        AND: [
          params.q
            ? {
                OR: [
                  { name: { contains: params.q, mode: "insensitive" } },
                  { description: { contains: params.q, mode: "insensitive" } }
                ]
              }
            : {},
          params.category ? { category: { slug: params.category } } : {}
        ]
      },
      include: { category: true },
      orderBy: { createdAt: "desc" }
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } })
  ]);

  return (
    <section className="container-page py-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-clay">Shop</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">All products</h1>
          <p className="mt-2 text-sm text-zinc-600">{products.length} styles available</p>
        </div>
        <form className="grid gap-3 sm:grid-cols-[220px_180px_auto]">
          <input name="q" defaultValue={params.q ?? ""} placeholder="Search products" className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-sm" />
          <select name="category" defaultValue={params.category ?? ""} className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-sm">
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          <button className="h-11 rounded-md bg-ink px-5 text-sm font-semibold text-white">Filter</button>
        </form>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <a href="/products" className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-zinc-500">
          All
        </a>
        {categories.map((category) => (
          <a
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-zinc-500"
          >
            {category.name}
          </a>
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {products.length === 0 ? <p className="mt-12 rounded-lg bg-white p-8 text-center text-zinc-600">No products match those filters.</p> : null}
    </section>
  );
}
