import React, { useState } from 'react';
import './PaymentOptions.css';

const PaymentOptions = ({ onSubmit }) => {
  const [selectedMethod, setSelectedMethod] = useState('cod');
  const [showQRCode, setShowQRCode] = useState(false);
  const [qrPaymentMethod, setQrPaymentMethod] = useState('');

  const paymentMethods = [
    { id: 'cod', name: 'Cash on Delivery', icon: '💵' },
    { id: 'phonepe', name: 'PhonePe', icon: '📱', hasQR: true },
    { id: 'googlepay', name: 'Google Pay', icon: 'G', hasQR: true },
    { id: 'paytm', name: 'Paytm', icon: 'P', hasQR: true },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' }
  ];

  const handlePaymentSelect = (methodId) => {
    setSelectedMethod(methodId);
    
    const method = paymentMethods.find(m => m.id === methodId);
    if (method?.hasQR) {
      setShowQRCode(true);
      setQrPaymentMethod(methodId);
    } else {
      setShowQRCode(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      paymentMethod: selectedMethod
    });
  };

  const generateQRCode = (method) => {
    // In real app, this would be a real QR code
    const qrData = {
      phonepe: 'https://phonepay.in/qr/UPI1234567890',
      googlepay: 'https://gpay.in/qr/GP1234567890',
      paytm: 'https://paytm.in/qr/P1234567890'
    };
    
    return qrData[method] || 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + method;
  };

  return (
    <form onSubmit={handleSubmit} className="payment-options">
      <h3>Payment Methods</h3>
      
      <div className="payment-methods-grid">
        {paymentMethods.map(method => (
          <div 
            key={method.id}
            className={`payment-method ${selectedMethod === method.id ? 'selected' : ''}`}
            onClick={() => handlePaymentSelect(method.id)}
          >
            <div className="method-icon">{method.icon}</div>
            <span className="method-name">{method.name}</span>
            {selectedMethod === method.id && (
              <div className="selected-indicator">✓</div>
            )}
          </div>
        ))}
      </div>

      {showQRCode && (
        <div className="qr-code-section">
          <h4>Scan QR Code to Pay</h4>
          <div className="qr-code-container">
            <div className="qr-code-placeholder">
              <div className="qr-code">
                <div className="qr-pattern">
                  {/* QR Code Pattern - In real app, use a QR code library */}
                  <div className="qr-square top-left"></div>
                  <div className="qr-square top-right"></div>
                  <div className="qr-square bottom-left"></div>
                  <div className="qr-code-text">
                    Scan with {qrPaymentMethod.toUpperCase()}
                  </div>
                  <div className="qr-code-amount">
                    <strong>Amount:</strong> $XXX.XX
                  </div>
                </div>
              </div>
            </div>
            <p className="qr-instruction">
              Open your {qrPaymentMethod} app and scan this QR code to complete payment
            </p>
          </div>
        </div>
      )}

      {selectedMethod === 'cod' && (
        <div className="cod-message">
          <p>💵 Pay cash when your order arrives</p>
          <p className="cod-note">Exact change is appreciated. Contactless payment preferred.</p>
        </div>
      )}

      <button type="submit" className="form-submit-btn">Continue to Review</button>
    </form>
  );
};

export default PaymentOptions;