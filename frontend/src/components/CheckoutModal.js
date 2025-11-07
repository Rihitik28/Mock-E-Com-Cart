import React from 'react';

const CheckoutModal = ({ total, onClose, onConfirm }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Confirm Checkout</h3>
        <p>Total Amount: ₹{total}</p>
        <div className="modal-buttons">
          <button onClick={onConfirm}>Confirm</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
