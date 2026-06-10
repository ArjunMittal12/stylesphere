import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <section className="container-page grid min-h-[70vh] place-items-center py-10">
      <div className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black tracking-tight">Create account</h1>
        <p className="mt-2 text-sm text-zinc-600">Save favorites, checkout faster, and track orders.</p>
        <div className="mt-6">
          <AuthForm mode="signup" />
        </div>
        <p className="mt-5 text-sm text-zinc-600">
          Already a member? <Link href="/login" className="font-semibold text-ink underline">Log in</Link>
        </p>
      </div>
    </section>
  );
}
