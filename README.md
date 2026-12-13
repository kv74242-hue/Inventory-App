# Storefront Inventory Manager

A client-side inventory management application built with React and Vite. The app seeds initial catalog data from the DummyJSON REST API, persists all user edits in `localStorage`, and computes live inventory valuation metrics during render without external state or UI libraries.

**Live Demo:** https://inventory-app-eight-lyart.vercel.app/

## Features

- **API Seeding & Persistence:** Fetches 15 initial products from `dummyjson.com/products` on first load and persists subsequent changes across page reloads via a custom `useLocalStorage` hook.
- **Validated Product Creation:** Controlled form inputs with numeric validation requiring a non-empty title, category, positive price, and non-negative stock count.
- **Inline Row Editing:** Row-isolated edit mode supporting live updates to title, price, and stock, with validation on save and full state revert on cancel.
- **Search, Filter & Non-Mutating Sort:** Real-time case-insensitive title search, an **In Stock Only** filter, price sorting (`Low to High` / `High to Low`) on a shallow array copy, and a one-click **Reset Filters** action.
- **Live Inventory Metrics:** Derived metrics tracking **Total Products**, **Out of Stock Count**, and **Total Inventory Value** (`price * stock`).
- **Catalog Reset:** **Reload API Data** control to re-fetch default catalog items and overwrite local storage.

## Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`, custom `useLocalStorage`), JavaScript (ES6+)
- **Build Tool:** Vite
- **Data & Persistence:** DummyJSON REST API, Browser `localStorage`
- **Deployment:** Vercel

## Run Locally

```bash
git clone [https://github.com/YOUR-USERNAME/storefront-inventory-manager.git](https://github.com/YOUR-USERNAME/storefront-inventory-manager.git)
cd storefront-inventory-manager
npm install
npm run dev
Replace `YOUR-USERNAME` in the clone URL, push the file, and paste `[https://inventory-app-eight-lyart.vercel.app/](https://inventory-app-eight-lyart.vercel.app/)` into the **About → Website** field on the right sidebar of your GitHub repository:

```bash
git add README.md
git commit -m "Add README with live Vercel demo link"
git push
