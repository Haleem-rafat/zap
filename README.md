# ZAP — landing page & admin dashboard

ZAP (Zedza Aesthetics Platform) is a UAE app for aesthetic clinics and doctors:
they order medical cosmetics and clinic supplies, join workshops and events,
and book marketing services for their clinic. This repo holds its public
landing page and the admin panel the team uses to run the platform.

**Live demo:** https://zap.framecasts.com — the dashboard runs on mock data,
so press *Sign in* on the login screen (any valid email and password work).

| Landing | Dashboard |
| --- | --- |
| ![Landing page](docs/landing.jpg) | ![Dashboard](docs/dashboard.jpg) |

| Products | Order details |
| --- | --- |
| ![Products](docs/products.jpg) | ![Order details](docs/order.jpg) |

## What's inside

- **Landing page** (`/`) — hero, about, services, how it works, pricing plans
  and a contact form, with a link to the dashboard.
- **Admin dashboard**
  - Overview: products, orders, doctors and clinics with 30-day growth,
    revenue chart, order volume, stock report, top products and revenue per
    category, all filterable by date range
  - Supplies: users (doctors and clinic owners) with approval, clinics with
    approval, orders through every stage from pending to delivered,
    categories, products and bundles, offers with their products
  - Events: event list and details, event categories
  - Marketing: service categories and sub-categories, services, and the
    requests clinics send for them
  - Management: roles, admins (suspend / activate), settings with payment
    methods, shipping fees and subscription plans

## Stack

React 18, Vite, TypeScript, React Router 6, Redux Toolkit, SWR, Tailwind CSS
with shadcn/ui, React Hook Form + Yup, Recharts, Framer Motion, axios.

## Running locally

```bash
npm install
npm run dev:demo
```

Opens on http://localhost:4000 with the mock API.

### Mock API

In demo mode (`VITE_USE_MOCKS=true`, set by `.env.demo`) every request is
answered by `src/mocks/adapter.ts`, an axios adapter that returns the same
response shapes as the real backend (`src/mocks/data.ts`, generated from a
fixed seed so it's the same on every load). Lists are paginated like the real
API, dates are placed relative to today so the dashboard always shows recent
activity, and actions such as changing an order status, approving a clinic or
adding a product update the in-memory data until the page is reloaded.

To run against a real server, use `npm run dev` with an `.env` file:

```env
VITE_API_BASE=https://api.example.com
```

## Deploying

The demo is a static build served by nginx in a container behind Caddy:

```bash
./deploy/deploy.sh
```

It builds with `npm run build:demo`, ships `dist/` to the server, rebuilds the
container and publishes it on `zap.framecasts.com`. A regular multi-stage
`Dockerfile` is included too if you'd rather build on the server.

## Project layout

```
src/
  modules/LandingPage   public landing page
  modules/              dashboard pages: Supplies, Events, Markting, Management, Auth
  shared/               layouts and shared UI (sidebar, tables, modals, pickers)
  app/api/              axios client, services and response types
  app/router            routes: landing at /, dashboard behind sign-in
  mocks/                fake API used for the demo
```
