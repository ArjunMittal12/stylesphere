import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <section className="container-page grid min-h-[70vh] place-items-center py-10">
      <div className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black tracking-tight">Log in</h1>
        <p className="mt-2 text-sm text-zinc-600">Access your cart, wishlist, and order history.</p>
        <div className="mt-6">
          <AuthForm mode="login" />
        </div>
        <p className="mt-5 text-sm text-zinc-600">
          New here? <Link href="/signup" className="font-semibold text-ink underline">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
