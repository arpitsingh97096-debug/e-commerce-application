# E-commerce Application

I'll track my progress of learning and building this e-commerce application here.

This starter storefront uses a modular monolith with Next.js, TypeScript, PostgreSQL, and Prisma.

## Architecture

- `src/app` contains the storefront and route entry points.
- `src/modules` is reserved for domain features such as catalog, cart, checkout, orders, customers, and payments.
- `src/lib` contains shared infrastructure, including the Prisma client.
- `prisma/schema.prisma` defines the catalog and order data model.
- One application owns business rules and talks to PostgreSQL. Payment processing will use a hosted provider and verified webhooks; payment card data should never be stored here.

## Local setup

Requirements: Node.js 20.9 or newer, npm, and Docker with Compose.

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`.
3. Start PostgreSQL: `docker compose up -d`
4. Create the first migration: `npm run db:migrate -- --name init`
5. Start the app: `npm run dev`

The storefront scaffold does not yet include authentication, a working product catalog, cart, checkout, or payment integration. Add those as separate domain modules as the product requirements become clear.

## Useful commands

- `npm run lint`
- `npm run typecheck`
- `npm run db:studio`
