# Demo Instructions

Short guide to run and demo the Vibe Commerce project.

Prerequisites
- Node.js (14+)
- npm
- Git

1) Backend
- cd backend
- npm install
- Start server:
  node index.js
- Default API base: http://localhost:5001

Useful endpoints
- GET /api/products — list products
- GET /api/cart — view cart items
- POST /api/cart { productId, qty } — add item (merges qty if already present)
- PUT /api/cart/:id { qty } — update line qty
- DELETE /api/cart/:id — remove line
- POST /api/checkout — clear cart

2) Frontend
- cd frontend
- npm install
- npm start
- Open http://localhost:3000

Demo flow
1. Open frontend in browser.
2. Click "Add to Cart" on a product.
3. Open DevTools → Network to observe POST /api/cart.
4. View cart in the UI (qty should increment when adding same product).
5. Change qty in cart or remove an item; observe PUT/DELETE network calls.
6. Click Checkout to clear the cart (POST /api/checkout).

Screenshots
- Save UI screenshots to `docs/` and update this file with image links.

Push to GitHub (if repo created)
- git remote add origin <REMOTE_URL>
- git branch -M main
- git push -u origin main

Notes
- Database file `db.sqlite` is ignored in .gitignore.
- API base can be overridden by setting REACT_APP_API_BASE when running the frontend.

