import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, UserRound } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "StyleSphere",
  description: "A modern full-stack clothing e-commerce experience."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#fbfaf7]/90 backdrop-blur">
          <nav className="container-page flex h-16 items-center justify-between gap-4">
            <Link href="/" className="text-xl font-black tracking-tight text-ink">
              StyleSphere
            </Link>
            <div className="hidden items-center gap-6 text-sm font-medium text-zinc-700 md:flex">
              <Link href="/products" className="hover:text-ink">
                Shop
              </Link>
              <Link href="/wishlist" className="hover:text-ink">
                Wishlist
              </Link>
              <Link href="/admin" className="hover:text-ink">
                Admin
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                aria-label="Profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200 bg-white hover:border-zinc-400"
              >
                <UserRound className="h-5 w-5" />
              </Link>
              <Link
                href="/cart"
                aria-label="Cart"
                className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white hover:bg-zinc-700"
              >
                <ShoppingBag className="h-5 w-5" />
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-20 border-t border-zinc-200 bg-white py-8">
          <div className="container-page flex flex-col gap-3 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
            <p>StyleSphere, curated wardrobe systems for modern living.</p>
            <div className="flex gap-4">
              <Link href="/products">Products</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/profile">Account</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
