import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductActions } from "@/components/ProductActions";
import { formatCurrency } from "@/lib/format";
import { prisma } from "@/lib/prisma";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { slug: id },
    include: { category: true, reviews: { include: { user: { select: { name: true } } } } }
  });

  if (!product) {
    notFound();
  }

  return (
    <section className="container-page grid gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="grid gap-4 md:grid-cols-2">
        {product.images.map((image, index) => (
          <div key={image} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-zinc-100">
            <Image src={image} alt={`${product.name} ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority={index === 0} />
          </div>
        ))}
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-moss">{product.category.name}</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">{product.name}</h1>
        <p className="mt-3 text-2xl font-bold">{formatCurrency(product.price)}</p>
        <p className="mt-5 leading-7 text-zinc-600">{product.description}</p>
        <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-5">
          <ProductActions productId={product.id} sizes={product.sizes} />
        </div>
        <div className="mt-6 grid gap-2 text-sm text-zinc-600">
          <p>Inventory: {product.inventory} available</p>
          <p>Free exchanges within 14 days.</p>
        </div>
        {product.reviews.length ? (
          <div className="mt-8">
            <h2 className="font-bold">Reviews</h2>
            <div className="mt-3 grid gap-3">
              {product.reviews.map((review) => (
                <div key={review.id} className="rounded-md border border-zinc-200 bg-white p-4 text-sm">
                  <p className="font-semibold">{review.user.name} rated {review.rating}/5</p>
                  {review.comment ? <p className="mt-1 text-zinc-600">{review.comment}</p> : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </aside>
    </section>
  );
}
