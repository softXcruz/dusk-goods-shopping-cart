<h1 align="center">Dusk Goods</h1>

<p align="center">
  An apparel storefront with product variants, a persistent cart and a validated checkout.
</p>
 
<p align="center">
  <a href="https://dusk-goods-sxc.vercel.app"><strong>Live demo</strong></a> ·
  <a href="https://github.com/softXcruz/dusk-goods-shopping-cart/issues">Report a bug</a>
</p>
 
<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white" alt="Zod">
</p>

![Dusk Goods store view](./public/img/store.webp)
 
| Quick view | Cart | Checkout validation |
| --- | --- | --- |
| ![Product quick view](./public/img/quickview.webp) | ![Cart drawer](./public/img/cart.webp) | ![Checkout with validation errors](./public/img/checkout.webp) |
 
## About
 
I built this to practice state management in React with TypeScript: a cart where the same product can exist in several colors and sizes, state transitions handled by reducers, and a form validated against a schema.
 
This is a front-end demo. Products are local data and no real payment or order is processed.
 
## What it does
 
- Shows 16 products with category filters.
- Opens a quick view to pick color and size before adding to the cart.
- Keeps each color and size combination as its own cart line, limited to 1–6 units.
- Saves the cart and the theme in `localStorage`, so both survive a reload.
- Validates the checkout form and shows an error under each invalid field.
- Calculates shipping ($12, free from $100) and an 8% estimated tax.
- Simulates the payment, then empties the cart and shows a confirmation.
- Light and dark themes, responsive layout.
 
## Run it locally
 
You need Node.js `^20.19.0` or `>=22.12.0`.
 
```bash
git clone https://github.com/softXcruz/dusk-goods-shopping-cart.git
cd dusk-goods-shopping-cart
npm install
npm run dev
```
 
Then open the URL that Vite prints (usually `http://localhost:5173`).
 
| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build |
| `npm run lint` | Runs ESLint |
 
## Stack
 
- React 19 and TypeScript
- Vite
- Tailwind CSS v4, shadcn/ui and Base UI
- React Hook Form and Zod
- Sonner for notifications, Lucide for icons
 
## Technical decisions and what I learned
 
**`useReducer` for the cart.** Adding, removing, changing quantities and clearing all live in one pure function. The actions are a TypeScript discriminated union, so each one only accepts its own payload.
 
**A variant is its own cart item.** Each line is identified by `productId-color-size`. Adding the same combination raises its quantity; a different color or size creates a new line.
 
**Limits are enforced in the reducer.** The buttons are disabled at 1 and 6, but the reducer checks the limits too, so the rule does not depend on the UI.
 
**A second reducer for the quick view.** Open state, selected product, color and size change together. Opening a product sets its first color and size M (or the first size available) in a single action.
 
**Totals are derived, not stored.** Subtotal and item count are calculated from the cart, so they cannot get out of sync with it.
 
**One schema for validation and types.** The Zod schema validates the form, and `z.infer` creates the form's TypeScript type from the same definition.
 
## Known limitations and next steps
 
- A corrupted cart in `localStorage` would break the app on load, because the saved JSON is parsed without validation.
- Card number and CVC are only checked by length.
- There are no automated tests yet.
- The production bundle is over 500 kB and could be split.
 
## Credits
 
Built by [softXcruz](https://github.com/softXcruz). Products, ratings and reviews are fictional.
