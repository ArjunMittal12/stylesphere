import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cartSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const user = await requireUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: { product: { include: { category: true } } },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const user = await requireUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = cartSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Invalid cart item" }, { status: 400 });
  }

  const product = await prisma.product.findUnique({ where: { id: parsed.data.productId } });
  if (!product || !product.sizes.includes(parsed.data.size) || product.inventory < parsed.data.quantity) {
    return NextResponse.json({ error: "Product is unavailable" }, { status: 400 });
  }

  const item = await prisma.cartItem.upsert({
    where: {
      userId_productId_size: {
        userId: user.id,
        productId: parsed.data.productId,
        size: parsed.data.size
      }
    },
    update: { quantity: { increment: parsed.data.quantity } },
    create: { userId: user.id, ...parsed.data },
    include: { product: true }
  });

  return NextResponse.json({ item });
}
