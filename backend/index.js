const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');

const PORT = process.env.PORT || 5001;
const DB_FILE = path.join(__dirname, 'db.sqlite');
const db = new sqlite3.Database(DB_FILE);

// --- Initialize Database ---
function initDb() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      name TEXT,
      price REAL
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER,
      qty INTEGER,
      createdAt TEXT
    )`);

    // Seed initial products if empty
    db.get('SELECT COUNT(*) as cnt FROM products', (err, row) => {
      if (err) return console.error(err);
      if (row && row.cnt === 0) {
        const items = [
          ['Vinyl Record', 19.99],
          ['Bluetooth Headphones', 49.99],
          ['Graphic Tee', 14.99],
          ['Coffee Mug', 9.5],
          ['Poster', 7.0],
          ['Sticker Pack', 4.99]
        ];
        const stmt = db.prepare('INSERT INTO products (name, price) VALUES (?, ?)');
        for (const it of items) stmt.run(it[0], it[1]);
        stmt.finalize();
        console.log('✅ Seeded default products');
      }
    });
  });
}

initDb();

const app = express();
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(cors({ origin: true }));

// --- ROUTES ---

// GET /api/products
app.get('/api/products', (req, res) => {
  db.all('SELECT id, name, price FROM products', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET /api/cart
app.get('/api/cart', (req, res) => {
  const sql = `
    SELECT c.id, c.productId, c.qty, p.name, p.price
    FROM cart c JOIN products p ON c.productId = p.id
  `;
  db.all(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST /api/cart - Add product to cart (merge if same product exists)
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  if (productId == null || qty == null || qty <= 0) return res.status(400).json({ error: 'Missing or invalid fields' });

  // Check if product already in cart
  db.get('SELECT id, qty FROM cart WHERE productId = ?', [productId], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });

    if (row) {
      // Update existing row by increasing qty
      const newQty = row.qty + qty;
      db.run('UPDATE cart SET qty = ? WHERE id = ?', [newQty, row.id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: row.id, productId, qty: newQty, updated: true });
      });
    } else {
      // Insert new cart row
      db.run(
        'INSERT INTO cart (productId, qty, createdAt) VALUES (?, ?, ?)',
        [productId, qty, new Date().toISOString()],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ id: this.lastID, productId, qty });
        }
      );
    }
  });
});

// PUT /api/cart/:id - Update quantity
app.put('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  const { qty } = req.body;
  db.run('UPDATE cart SET qty = ? WHERE id = ?', [qty, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// DELETE /api/cart/:id - Remove item
app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM cart WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// POST /api/checkout - Clear cart
app.post('/api/checkout', (req, res) => {
  db.run('DELETE FROM cart', function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Checkout successful, cart cleared' });
  });
});

// --- Start Server ---
app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));
