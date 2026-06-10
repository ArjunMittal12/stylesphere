# StyleSphere

StyleSphere is a full-stack clothing e-commerce website built with Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and Stripe.

## Features

- Modern responsive storefront with featured products and category browsing
- Product listing with search and category filters
- Product details with image gallery, size selection, and quantity selection
- Email/password authentication with HTTP-only JWT cookies
- Persistent cart and wishlist stored in PostgreSQL
- Stripe Checkout session creation and webhook handling
- User profile with order history
- Admin dashboard for product CRUD, inventory updates, and order status management
- Prisma models for users, products, categories, cart items, wishlist items, orders, order items, and reviews

## Tech Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Stripe Checkout
- bcryptjs, jose, zod

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template:

```bash
cp .env.example .env
```

3. Fill in `.env`:

```bash
DATABASE_URL="postgresql://YOUR_MAC_USERNAME@localhost:5432/stylesphere?schema=public"
JWT_SECRET="use-a-long-random-secret"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

4. Create and seed the database:

```bash
npm run prisma:migrate -- --name init
npm run db:seed
```

On a Homebrew PostgreSQL install, `YOUR_MAC_USERNAME` is usually the output of `whoami`. For example:

```bash
whoami
```

If that prints `arjunmittal`, use:

```bash
DATABASE_URL="postgresql://arjunmittal@localhost:5432/stylesphere?schema=public"
```

5. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Seeded Admin

The seed script creates an admin account:

- Email: `admin@stylesphere.dev`
- Password: `admin12345`

Use it to access `/admin`.

## Stripe Webhook

For local webhook testing:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Put the generated webhook secret in `STRIPE_WEBHOOK_SECRET`. When `checkout.session.completed` is received, the app marks the order as paid, decrements inventory, and clears the user's cart.

## Project Structure

```text
app/
  api/                 API routes for auth, products, cart, wishlist, checkout, orders, admin, Stripe
  admin/               Admin dashboard
  cart/                Cart page
  checkout/            Checkout page
  login/ signup/       Authentication pages
  products/            Listing and detail pages
  profile/             User order history
components/            Reusable UI, auth, product, and action components
lib/                   Prisma, auth, validation, Stripe, formatting utilities
prisma/                Prisma schema and seed data
```

## Deployment

1. Create a PostgreSQL database on a provider such as Neon, Supabase, Railway, or Render.
2. Add all variables from `.env.example` to the deployment platform.
3. Set `NEXT_PUBLIC_APP_URL` to the deployed site URL.
4. Run Prisma migrations during deployment:

```bash
npm run prisma:generate
npm run prisma:deploy
```

5. Configure Stripe Checkout keys and add a live webhook endpoint:

```text
https://your-domain.com/api/stripe/webhook
```

6. Build and start:

```bash
npm run build
npm run start
```

## Notes

- Prices are stored in cents.
- Product images are seeded from Unsplash remote URLs.
- The checkout endpoint creates an order before sending the customer to Stripe; webhook completion finalizes payment state.
