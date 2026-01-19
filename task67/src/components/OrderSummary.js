import React from 'react';
import './OrderSummary.css';

const OrderSummary = ({ cartItems, total }) => {
  return (
    <div className="order-summary">
      <h3>Order Summary</h3>
      <div className="summary-items">
        {cartItems.map(item => (
          <div key={item.id} className="summary-item">
            <div className="item-info">
              <span className="item-name">{item.name}</span>
              <span className="item-quantity">x{item.quantity}</span>
            </div>
            <span className="item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <div className="summary-total">
        <div className="subtotal">
          <span>Subtotal:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="shipping">
          <span>Shipping:</span>
          <span>{total > 50 ? 'FREE' : '$5.99'}</span>
        </div>
        <div className="tax">
          <span>Tax (8%):</span>
          <span>${(total * 0.08).toFixed(2)}</span>
        </div>
        <div className="grand-total">
          <span>Total:</span>
          <span>${(total + (total * 0.08) + (total > 50 ? 0 : 5.99)).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;