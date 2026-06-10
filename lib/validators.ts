import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const cartSchema = z.object({
  productId: z.string().min(1),
  size: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(20)
});

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens"),
  description: z.string().min(10),
  price: z.coerce.number().int().min(100),
  images: z.array(z.string().url()).min(1),
  sizes: z.array(z.string().min(1)).min(1),
  inventory: z.coerce.number().int().min(0),
  featured: z.boolean().default(false),
  categoryId: z.string().min(1)
});

export const checkoutSchema = z.object({
  shippingName: z.string().min(2),
  shippingAddress: z.string().min(8)
});
