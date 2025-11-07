import React from 'react';

const Caarts = ({ cart, updateQty, removeFromCart, total, onCheckout }) => {
  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name}</span>
              <input
                type="number"
                value={item.qty}
                onChange={e => updateQty(item.id, parseInt(e.target.value))}
                min="1"
              />
              <span>₹{item.price * item.qty}</span>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <hr />
          <h3>Total: ₹{total}</h3>
          <button onClick={onCheckout}>Checkout</button>
        </>
      )}
    </div>
  );
};

export default Caarts;
