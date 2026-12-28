# Wonderbox — React + TypeScript Toys Product List

A responsive toys product catalog built with **React 19**, **TypeScript**, and **Vite**.

## Features

- **12 Curated Toy Products** with studio product photos in `public/images/`
- **Live Search** by toy name, brand, category, age group, SKU, materials, or tags
- **Multi-Facet Filtering**: category pills, age group filter (`0–2 yrs` to `9+ yrs`), in-stock only, and saved favorites toggle
- **Sorting**: Featured, Price (Low–High / High–Low), Top Rated, and Name (A–Z)
- **Grid & List Views** with preference persisted in `localStorage`
- **Product Detail Modal**: highlights, materials & safety tags, stock status, wishlist toggle, and add-to-bag action
- **Shopping Bag Drawer**: free shipping progress meter (`$50` threshold), quantity steppers, item removal, subtotal/shipping totals, and demo checkout
- **Add Custom Toy Modal**: validated TypeScript form that saves new products to `localStorage`

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Typecheck and create a production build in `dist/`
- `npm run preview` — Preview the production build locally

## Project Structure

```text
src/
  components/
    AddToyModal.tsx
    CartDrawer.tsx
    FilterBar.tsx
    Header.tsx
    ToyCard.tsx
    ToyDetailModal.tsx
  data/
    toys.ts
  hooks/
    useLocalStorage.ts
  styles/
    global.css
  types/
    toy.ts
  utils/
    format.ts
  App.tsx
  main.tsx
public/
  images/
```

