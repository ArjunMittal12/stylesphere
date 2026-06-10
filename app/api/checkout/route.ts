import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { checkoutSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const user = await requireUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = checkoutSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Invalid checkout details" }, { status: 400 });
  }

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: { product: true }
  });
  if (!cartItems.length) {
    return NextResponse.json({ error: "Your cart is empty" }, { status: 400 });
  }

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const order = await prisma.order.create({
    data: {
      userId: user.id,
      total,
      shippingName: parsed.data.shippingName,
      shippingAddress: parsed.data.shippingAddress,
      items: {
        create: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          size: item.size,
          price: item.product.price
        }))
      }
    },
    include: { items: { include: { product: true } } }
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "usd",
        unit_amount: item.price,
        product_data: {
          name: `${item.product.name} (${item.size})`,
          images: item.product.images.slice(0, 1)
        }
      }
    })),
    metadata: { orderId: order.id, userId: user.id },
    success_url: `${appUrl}/profile?checkout=success`,
    cancel_url: `${appUrl}/checkout?checkout=cancelled`
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: session.id }
  });

  return NextResponse.json({ url: session.url });
}
