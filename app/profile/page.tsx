import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/LogoutButton";
import { formatCurrency } from "@/lib/format";
import { getSessionFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await getSessionFromRequest();
  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUniqueOrThrow({
    where: { id: session.id },
    include: {
      orders: {
        include: { items: { include: { product: true } } },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  return (
    <section className="container-page py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-clay">Account</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{user.name}</h1>
          <p className="mt-1 text-zinc-600">{user.email}</p>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-black">Order history</h2>
        <div className="mt-5 grid gap-4">
          {user.orders.map((order) => (
            <article key={order.id} className="rounded-lg border border-zinc-200 bg-white p-5">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-bold">Order {order.id.slice(-8).toUpperCase()}</p>
                  <p className="text-sm text-zinc-600">{new Date(order.createdAt).toLocaleDateString()} · {order.status}</p>
                </div>
                <p className="font-bold">{formatCurrency(order.total)}</p>
              </div>
              <div className="mt-4 grid gap-2">
                {order.items.map((item) => (
                  <Link href={`/products/${item.product.slug}`} key={item.id} className="text-sm text-zinc-700 hover:underline">
                    {item.quantity} x {item.product.name}, size {item.size}
                  </Link>
                ))}
              </div>
            </article>
          ))}
          {user.orders.length === 0 ? <p className="rounded-lg bg-white p-8 text-center text-zinc-600">No orders yet.</p> : null}
        </div>
      </div>
    </section>
  );
}
