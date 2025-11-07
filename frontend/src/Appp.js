import React, { useState, useEffect } from 'react';
import Products from './components/Product';
import Carts from './components/Caarts';
import CheckoutModal from './components/CheckoutModals';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5001';

const Appp = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/cart`);
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  // Add product to cart (POST) or increase qty if already present (PUT)
  const addToCart = async (product) => {
    console.log('addToCart clicked', product);
    try {
      const productId = Number(product.id);
      if (!productId) {
        console.error('Invalid product id', product);
        return;
      }

      const res = await fetch(`${API_BASE}/api/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, qty: 1 })
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        console.error('Add to cart failed:', data || res.statusText);
        return;
      }

      console.log('Add to cart response:', data);
      await fetchCart();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  // Update cart item quantity
  const updateQty = async (id, qty) => {
    try {
      if (qty <= 0) {
        await removeFromCart(id);
        return;
      }

      await fetch(`${API_BASE}/api/cart/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qty })
      });

      await fetchCart();
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  // Remove item from cart
  const removeFromCart = async (id) => {
    try {
      await fetch(`${API_BASE}/api/cart/${id}`, { method: 'DELETE' });
      await fetchCart();
    } catch (err) {
      console.error('Error removing from cart:', err);
    }
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const handleCheckout = async () => {
    try {
      await fetch(`${API_BASE}/api/checkout`, { method: 'POST' });
      await fetchCart();
      setShowCheckout(false);
      alert('Checkout successful!');
    } catch (err) {
      console.error('Error during checkout:', err);
    }
  };

  return (
    <div className="app-container">
      <h1>🛒 Vibe Commerce</h1>
      <div className="main-content">
        <Products products={products} addToCart={addToCart} />
        <Carts
          cart={cart}
          updateQty={updateQty}
          removeFromCart={removeFromCart}
          total={getTotal()}
          onCheckout={() => setShowCheckout(true)}
        />
      </div>

      {showCheckout && (
        <CheckoutModal
          total={getTotal()}
          onClose={() => setShowCheckout(false)}
          onConfirm={handleCheckout}
        />
      )}
    </div>
  );
};

export default Appp;
