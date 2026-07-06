check it out here : easybuy-six.vercel.app

# EasyBuy

A full-stack ecommerce storefront built with Next.js 16 (App Router), MongoDB, and Stripe.

## Features

- Product catalog, product detail pages, reviews
- Cart, wishlist, checkout, Stripe payments
- User accounts: register, login, refresh tokens, password reset, profile, addresses, order history
- Admin dashboard: products, inventory, orders, users, analytics, settings
- Blog, careers, press, help center, contact
- Static pages: about, privacy, terms, cookies, shipping, returns
- Animated UI with Framer Motion and GSAP, charts with Recharts, forms with React Hook Form + Zod

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (access + refresh tokens), bcrypt
- **Payments:** Stripe
- **State / data:** Zustand, React Hook Form, Zod
- **Animation:** Framer Motion, GSAP
- **Charts:** Recharts

## Getting started

```bash
npm install
npm run dev
```

App runs at http://localhost:3000.

## Environment variables

This repo ships with a `.env.local` containing **placeholder values**. To make the app fully functional, replace them in `.env.local` (or in your deployment platform's env-var UI):

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` / `JWT_REFRESH_SECRET` | JWT signing keys (change from defaults!) |
| `JWT_EXPIRE` / `JWT_REFRESH_EXPIRE` | Token lifetimes |
| `STRIPE_SECRET_KEY` | Stripe secret (server) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable (client) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing |
| `NEXT_PUBLIC_APP_URL` | Public app URL |
| `NEXT_PUBLIC_APP_NAME` | Display name |

Until you fill these in, static pages render normally but anything that touches the DB (login, products, cart, checkout, admin) will fail.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run lint` — ESLint
- `npm run seed` — seed the database with sample data (requires a working `MONGODB_URI`)

## Status

🚧 In development. Core flows are wired up; backend currently requires real credentials to be functional.

## Author

Gaghan A.M — https://github.com/GaghanCode
