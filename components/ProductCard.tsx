import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatCurrency } from "@/lib/format";

type ProductCardProps = {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: string[];
    category?: { name: string };
  };
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="grid gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">{product.category?.name ?? "StyleSphere"}</p>
            <Link href={`/products/${product.slug}`} className="mt-1 block font-semibold text-ink hover:underline">
              {product.name}
            </Link>
          </div>
          <Heart className="mt-1 h-5 w-5 text-zinc-400" />
        </div>
        <p className="font-semibold">{formatCurrency(product.price)}</p>
        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-3 text-sm font-semibold text-white hover:bg-zinc-700"
          >
            <Eye className="h-4 w-4" />
            View
          </Link>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-3 text-sm font-semibold text-ink hover:border-zinc-500"
          >
            <ShoppingBag className="h-4 w-4" />
            Select
          </Link>
        </div>
      </div>
    </article>
  );
}
