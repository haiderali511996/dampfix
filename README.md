# Purex Damp-Fix store

Online store for Purex Damp-Fix water proofing liquid rubber. Next.js, exported as a static site.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `out/`.

## Before going live

Edit `src/lib/site.ts`. Values marked `PLACEHOLDER` are not real yet:

- `whatsapp`: the number that receives orders
- `PACKS`: the price of each pack size
- `delivery`: delivery fee and free-delivery threshold

## How orders arrive

Checkout is cash on delivery. After placing an order the customer sends it to the shop on WhatsApp as a
ready-written message. To also receive every order as JSON (for a Google Sheet, email or your own API), set
`NEXT_PUBLIC_ORDER_WEBHOOK` to a URL that accepts a POST.

Card payment is switched off. To turn it on, connect a gateway in `src/lib/payments.ts` and set
`cardEnabled: true` in `src/lib/site.ts`.

## Where things are

- `src/lib/site.ts`: prices, colours, pack sizes, coverage and drying figures
- `src/lib/guides.ts`: the step-by-step guide for each surface
- `src/app`: pages (home, product, cart, checkout, order confirmation)
- `public/media`: product and before photos
