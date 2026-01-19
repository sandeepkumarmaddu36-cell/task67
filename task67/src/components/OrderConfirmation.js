import React, { useState } from 'react';
import './OrderConfirmation.css';
import Invoice from './Invoice';

const OrderConfirmation = ({ customerData, deliveryData, paymentData, cartItems = [], totalPrice = 0, onConfirm }) => {
  const [showInvoice, setShowInvoice] = useState(false);
  
  const order = {
    id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    date: new Date().toLocaleDateString(),
    status: 'Confirmed',
    estimatedDelivery: 'Tomorrow, 2-4 PM',
    trackingId: `TRACK-${Math.random().toString(36).substr(2, 10).toUpperCase()}`
  };

  const orderSteps = [
    { id: 1, name: 'Order Placed', status: 'completed', time: 'Just now' },
    { id: 2, name: 'Processing', status: 'active', time: 'In progress' },
    { id: 3, name: 'Shipped', status: 'pending', time: 'Tomorrow' },
    { id: 4, name: 'Out for Delivery', status: 'pending', time: 'Tomorrow, 2 PM' },
    { id: 5, name: 'Delivered', status: 'pending', time: 'Tomorrow, 4 PM' }
  ];

  const handleConfirmOrder = () => {
    onConfirm();
  };

  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <div className="success-icon">✅</div>
        <h2>Order Confirmed!</h2>
        <p className="confirmation-message">
          Thank you for your order. We've received it and are processing it now.
        </p>
      </div>

      {/* Review Order Details */}
      <div className="order-review">
        <h3>Order Review</h3>
        
        <div className="review-section">
          <h4>📦 Items</h4>
          <div className="review-items">
            {cartItems.map((item) => (
              <div key={item.id} className="review-item">
                <span>{item.name} x {item.quantity || 1}</span>
                <span>${((item.price * (item.quantity || 1)).toFixed(2))}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="review-section">
          <h4>👤 Customer Details</h4>
          <div className="review-details">
            <p><strong>Name:</strong> {customerData?.fullName}</p>
            <p><strong>Email:</strong> {customerData?.email}</p>
            <p><strong>Phone:</strong> {customerData?.phone}</p>
            <p><strong>Address:</strong> {customerData?.address}, {customerData?.city}, {customerData?.state} {customerData?.zipCode}</p>
          </div>
        </div>

        <div className="review-section">
          <h4>🚚 Delivery Method</h4>
          <div className="review-details">
            <p><strong>Option:</strong> {deliveryData?.deliveryOption}</p>
            <p><strong>Time Slot:</strong> {deliveryData?.deliveryTime}</p>
            <p><strong>Delivery Charge:</strong> ${deliveryData?.deliveryPrice?.toFixed(2)}</p>
          </div>
        </div>

        <div className="review-section">
          <h4>💳 Payment Method</h4>
          <div className="review-details">
            <p><strong>Method:</strong> {paymentData?.paymentMethod?.toUpperCase()}</p>
          </div>
        </div>
      </div>

      <div className="order-summary-card">
        <h3>Order Summary</h3>
        <div className="order-details-grid">
          <div className="order-detail">
            <span className="detail-label">Order ID:</span>
            <span className="detail-value">{order.id}</span>
          </div>
          <div className="order-detail">
            <span className="detail-label">Order Date:</span>
            <span className="detail-value">{order.date}</span>
          </div>
          <div className="order-detail">
            <span className="detail-label">Status:</span>
            <span className="status-badge">{order.status}</span>
          </div>
          <div className="order-detail">
            <span className="detail-label">Estimated Delivery:</span>
            <span className="detail-value">{order.estimatedDelivery}</span>
          </div>
          <div className="order-detail">
            <span className="detail-label">Tracking ID:</span>
            <span className="detail-value tracking-id">{order.trackingId}</span>
          </div>
          <div className="order-detail">
            <span className="detail-label">Total Amount:</span>
            <span className="detail-value total-amount">${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="order-timeline">
        <h3>Order Status</h3>
        <div className="timeline">
          {orderSteps.map((step, index) => (
            <div key={step.id} className="timeline-step">
              <div className={`step-indicator ${step.status}`}>
                {step.status === 'completed' ? '✓' : index + 1}
              </div>
              <div className="step-info">
                <h4>{step.name}</h4>
                <p>{step.time}</p>
              </div>
              {index < orderSteps.length - 1 && (
                <div className={`step-connector ${step.status}`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="delivery-executive">
        <h3>Your Delivery Executive</h3>
        <div className="executive-card">
          <div className="executive-avatar">🚴‍♂️</div>
          <div className="executive-info">
            <h4>Rajesh Kumar</h4>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Rating:</strong> ⭐⭐⭐⭐⭐ (4.9)</p>
            <p><strong>Vehicle:</strong> Honda Activa</p>
          </div>
          <button className="call-btn">📞 Call Now</button>
        </div>
      </div>

      <div className="whats-next">
        <h3>What's Next?</h3>
        <div className="next-steps">
          <div className="next-step">
            <div className="step-icon">📱</div>
            <div className="step-content">
              <h4>Track Your Order</h4>
              <p>Use the tracking ID above to track your order in real-time</p>
            </div>
          </div>
          <div className="next-step">
            <div className="step-icon">📧</div>
            <div className="step-content">
              <h4>Check Your Email</h4>
              <p>We've sent order confirmation and invoice to your email</p>
            </div>
          </div>
          <div className="next-step">
            <div className="step-icon">👨‍🍳</div>
            <div className="step-content">
              <h4>Order Processing</h4>
              <p>Our team is preparing your order for shipment</p>
            </div>
          </div>
        </div>
      </div>

      <div className="confirmation-actions">
        <button onClick={() => setShowInvoice(true)} className="invoice-btn">
          📄 View Invoice
        </button>
        <button onClick={() => window.location.href = '/track'} className="track-btn">
          🚚 Track Order
        </button>
        <button onClick={handleConfirmOrder} className="continue-btn">
          ✓ Order Confirmed
        </button>
      </div>

      {showInvoice && (
        <div className="invoice-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Order Invoice</h3>
              <button onClick={() => setShowInvoice(false)} className="close-modal">
                ×
              </button>
            </div>
            <div className="modal-body">
              <Invoice 
                order={{ cartItems, total: totalPrice }}
                customer={customerData}
                delivery={deliveryData}
                payment={paymentData}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderConfirmation;