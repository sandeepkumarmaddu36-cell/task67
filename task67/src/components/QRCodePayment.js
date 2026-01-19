import React, { useState } from 'react';
import './QRCodePayment.css';

const QRCodePayment = ({ amount, paymentMethod }) => {
  const [paymentStatus, setPaymentStatus] = useState('pending');
  const [upiId, setUpiId] = useState('');

  const qrData = {
    phonepe: {
      name: 'PhonePe',
      upiId: 'yourname@ybl',
      color: '#5f259f',
      qrCode: 'PHONEPE_QR_CODE_DATA'
    },
    googlepay: {
      name: 'Google Pay',
      upiId: 'yourname@okhdfcbank',
      color: '#5f259f',
      qrCode: 'GPAY_QR_CODE_DATA'
    },
    paytm: {
      name: 'Paytm',
      upiId: 'yourname@paytm',
      color: '#002e6e',
      qrCode: 'PAYTM_QR_CODE_DATA'
    }
  };

  const method = qrData[paymentMethod] || qrData.googlepay;

  const handlePaymentComplete = () => {
    setPaymentStatus('completed');
    // In real app, verify payment with backend
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(method.upiId);
    alert('UPI ID copied to clipboard!');
  };

  return (
    <div className="qr-code-payment">
      <div className="payment-header">
        <h3>Pay with {method.name}</h3>
        <div className="payment-amount">
          Amount: <strong>${amount.toFixed(2)}</strong>
        </div>
      </div>

      <div className="qr-container">
        <div className="qr-code-display">
          {/* Simulated QR Code */}
          <div className="qr-simulation" style={{ borderColor: method.color }}>
            <div className="qr-grid">
              {Array.from({ length: 25 }).map((_, i) => (
                <div 
                  key={i} 
                  className="qr-cell" 
                  style={{ 
                    backgroundColor: Math.random() > 0.5 ? method.color : 'transparent'
                  }}
                />
              ))}
            </div>
            <div className="qr-center">
              <div className="method-logo" style={{ color: method.color }}>
                {paymentMethod === 'phonepe' ? 'PP' : 
                 paymentMethod === 'googlepay' ? 'GP' : 'PT'}
              </div>
            </div>
          </div>
        </div>

        <div className="payment-details">
          <div className="upi-details">
            <h4>OR Pay via UPI ID</h4>
            <div className="upi-id-container">
              <span className="upi-id">{method.upiId}</span>
              <button onClick={handleCopyUPI} className="copy-btn">
                Copy
              </button>
            </div>
          </div>

          <div className="payment-steps">
            <h4>How to Pay:</h4>
            <ol>
              <li>Open {method.name} app on your phone</li>
              <li>Tap on 'Scan QR Code'</li>
              <li>Scan the QR code above</li>
              <li>Confirm payment of ${amount.toFixed(2)}</li>
              <li>Wait for confirmation</li>
            </ol>
          </div>
        </div>
      </div>

      {paymentStatus === 'pending' ? (
        <button onClick={handlePaymentComplete} className="payment-confirm-btn">
          I've Completed Payment
        </button>
      ) : (
        <div className="payment-success">
          <div className="success-icon">✅</div>
          <p>Payment Successful! Your order is confirmed.</p>
        </div>
      )}
    </div>
  );
};

export default QRCodePayment;