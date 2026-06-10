import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const { quantity } = await request.json();
  const value = Math.max(1, Math.min(20, Number(quantity) || 1));

  const item = await prisma.cartItem.updateMany({
    where: { id, userId: user.id },
    data: { quantity: value }
  });
  return NextResponse.json({ updated: item.count });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  await prisma.cartItem.deleteMany({ where: { id, userId: user.id } });
  return NextResponse.json({ ok: true });
}
