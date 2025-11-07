-- Drop existing tables if any
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS cart;

-- Create tables
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productId INTEGER NOT NULL,
    qty INTEGER NOT NULL,
    createdAt TEXT NOT NULL,
    FOREIGN KEY (productId) REFERENCES products(id)
);

-- Insert default products
INSERT INTO products (name, price) VALUES
('Vinyl Record', 19.99),
('Bluetooth Headphones', 49.99),
('Graphic Tee', 14.99),
('Coffee Mug', 9.50),
('Poster', 7.00),
('Sticker Pack', 4.99);
