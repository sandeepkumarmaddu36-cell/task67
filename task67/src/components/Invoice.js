import React from 'react';
import './Invoice.css';

const Invoice = ({ order, customer, delivery, payment }) => {
  const invoiceData = {
    invoiceNo: `INV-${Date.now().toString().slice(-8)}`,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    orderId: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    items: order.cartItems,
    subtotal: order.total,
    tax: order.total * 0.08,
    shipping: order.total > 50 ? 0 : 5.99,
    total: order.total + (order.total * 0.08) + (order.total > 50 ? 0 : 5.99)
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert('Invoice downloaded successfully!');
    // In real app, generate PDF and download
  };

  return (
    <div className="invoice">
      <div className="invoice-header">
        <div className="invoice-title">
          <h2>INVOICE</h2>
          <p className="invoice-no">Invoice #: {invoiceData.invoiceNo}</p>
        </div>
        <div className="company-info">
          <h1>ShopEasy</h1>
          <p>123 Shopping Street, Mall Road</p>
          <p>New Delhi, Delhi 110001</p>
          <p>GSTIN: 27AABCU9603R1ZX</p>
        </div>
      </div>

      <div className="invoice-details-grid">
        <div className="invoice-detail">
          <h4>Bill To:</h4>
          <p><strong>{customer.fullName}</strong></p>
          <p>{customer.address}</p>
          <p>{customer.city}, {customer.state} {customer.zipCode}</p>
          <p>Phone: {customer.phone}</p>
          <p>Email: {customer.email}</p>
        </div>

        <div className="invoice-detail">
          <h4>Invoice Details:</h4>
          <p><strong>Date:</strong> {invoiceData.date}</p>
          <p><strong>Time:</strong> {invoiceData.time}</p>
          <p><strong>Order ID:</strong> {invoiceData.orderId}</p>
          <p><strong>Payment Method:</strong> {payment.method}</p>
          <p><strong>Status:</strong> <span className="status-paid">PAID</span></p>
        </div>
      </div>

      <div className="invoice-table">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>{item.quantity}</td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="invoice-totals">
        <div className="totals-row">
          <span>Subtotal:</span>
          <span>${invoiceData.subtotal.toFixed(2)}</span>
        </div>
        <div className="totals-row">
          <span>Tax (8%):</span>
          <span>${invoiceData.tax.toFixed(2)}</span>
        </div>
        <div className="totals-row">
          <span>Shipping:</span>
          <span>${invoiceData.shipping.toFixed(2)}</span>
        </div>
        <div className="totals-row grand-total">
          <span>Total Amount:</span>
          <span>${invoiceData.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="delivery-info">
        <h4>Delivery Information</h4>
        <p><strong>Delivery Executive:</strong> {delivery.boyName} ({delivery.boyPhone})</p>
        <p><strong>Vehicle:</strong> {delivery.vehicle}</p>
        <p><strong>Expected Delivery:</strong> {delivery.expectedDate}</p>
        <p><strong>Time Slot:</strong> {delivery.timeSlot}</p>
      </div>

      <div className="invoice-footer">
        <p className="thank-you">Thank you for shopping with us!</p>
        <p className="footer-note">
          This is a computer generated invoice. No signature required.
        </p>
      </div>

      <div className="invoice-actions">
        <button onClick={handlePrint} className="print-btn">
          🖨️ Print Invoice
        </button>
        <button onClick={handleDownload} className="download-btn">
          ⬇️ Download PDF
        </button>
        <button onClick={() => window.location.href = '/'} className="home-btn">
          🏠 Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default Invoice;