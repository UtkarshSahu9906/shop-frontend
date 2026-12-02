# Shop Frontend

React (Vite) storefront for the [Shop API](https://github.com/<your-username>/shop-api).

## Run

1. Start the backend first (in the `shop-api` repo):
   ```bash
   python -m uvicorn app.main:app --reload
   ```
2. Then in this repo:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

In development, requests to `/api/*` are proxied to `http://127.0.0.1:8000` (see `vite.config.js`).

## Features

- Browse and search products
- Register / login (JWT stored in localStorage)
- Cart (persisted in localStorage) and checkout
- Order history with mock pay and cancel
- Admin page: add, edit price/stock and delete products
