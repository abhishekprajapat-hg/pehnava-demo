# Pehnava by Bhumi

A responsive React storefront based on the Pehnava design boards. Includes collection filters and sorting, product variants and galleries, search, bag, demo checkout, confirmation and order tracking, a browser-local order history, and brand and help pages.

## Run locally

```sh
npm ci
npm run dev
```

Build with `npm run build` and inspect the output with `npm run preview`. On static hosting, configure a fallback to `index.html` for browser routes.

The catalog and prices are examples. The bag and demo order history persist in the current browser. Checkout does not save form contact details or charge customers. Product and editorial imagery in `public/images` was generated for this storefront and should be replaced with photos of the actual stock before taking orders.
