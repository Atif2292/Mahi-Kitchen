# Mahi's Kitchen — Order Ledger

A mobile-first web app for recording flat orders and payments, styled with a
warm paper-like theme. All data lives in the browser's **localStorage**, so
every device keeps its own records — no backend, no accounts.

## Features

- **Daily** — for any day, record which flats received an order and toggle
  each one's payment between Pending and Paid, with a collection progress bar
  and a "mark all paid" shortcut.
- **Monthly** — count orders per flat for any month, with stat cards and a
  bar chart of the top flats.
- Quick-add chips for every flat you've recorded before.

## Develop

```sh
bun install
bun run dev
```

## Deploy to Vercel

```sh
bun install -g vercel   # or: npm i -g vercel
vercel                  # run from this folder, accept the defaults
```

Vercel auto-detects Vite: build command `vite build`, output `dist`.
No configuration or environment variables needed.
