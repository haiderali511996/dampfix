# Purex Damp-Fix store

Online store for Purex Damp-Fix water proofing liquid rubber, built with Next.js and hosted on Vercel.

## Run it

```bash
npm install
npm run dev
```

Locally, orders and settings are saved as JSON files in `.data/`. Set `ADMIN_PASSWORD` and `ADMIN_SECRET`
in `.env.local` to sign in to the admin panel.

## Admin panel

`/admin` shows incoming orders (with status: new, confirmed, dispatched, delivered, cancelled) and lets the
owner change pack prices, the delivery fee, the free-delivery threshold and the WhatsApp number.

On Vercel it needs:

- a private Blob store connected to the project (provides `BLOB_READ_WRITE_TOKEN`)
- `ADMIN_PASSWORD`: the sign-in password
- `ADMIN_SECRET`: a long random string that signs the sign-in cookie

## How orders arrive

Checkout is cash on delivery. Each order is saved for the admin panel, and the customer is handed a
ready-written WhatsApp message to send to the shop. Card payment is shown as "coming soon".

## Where things are

- `src/lib/site.ts`: colours, pack sizes, starting prices, coverage and drying figures
- `src/lib/guides.ts`: the step-by-step guide for each surface
- `src/lib/db.ts`: storage for orders and settings
- `src/app`: pages, the admin panel and the API routes
- `src/app/terms`, `returns`, `privacy`: the policy pages
- `public/media`: product and before photos
