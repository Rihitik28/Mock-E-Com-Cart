# Backend README

Simple Express + SQLite backend for Vibe Commerce.

Setup
1. Install dependencies

   cd backend
   npm install

2. Start server

   node index.js

   - The server listens on port 5001 by default (use PORT env to override).
   - Database file: `db.sqlite` (auto-created in backend/)

Development
- Use nodemon for auto-reload during development:

  npx nodemon index.js

API Endpoints
- GET /api/products
  - Returns: list of products (id, name, price)

- GET /api/cart
  - Returns: cart lines with fields: { id, productId, qty, name, price }

- POST /api/cart
  - Body: { productId, qty }
  - Behavior: if productId already exists in cart, qty is merged (increased), otherwise a new line is created
  - Example curl:

    curl -X POST http://localhost:5001/api/cart \
      -H "Content-Type: application/json" \
      -d '{"productId":1,"qty":1}'

- PUT /api/cart/:id
  - Body: { qty }
  - Updates the quantity for the cart row with id

- DELETE /api/cart/:id
  - Removes the cart row with id

- POST /api/checkout
  - Clears the cart

Notes
- `db.sqlite` is included in `.gitignore` in the repo to avoid committing local DB state.
- Seed data: the server seeds a small product list if none exist.
- For debugging, check server logs in the terminal; morgan prints incoming requests.

If you want me to add example Postman collection JSON or extend logging, tell me which format you prefer.