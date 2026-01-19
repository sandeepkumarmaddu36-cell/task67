import React, { useState } from 'react';
import './Checkout.css';
import CustomerDetails from './CustomerDetails';
import DeliveryDetails from './DeliveryDetails';
import PaymentOptions from './PaymentOptions';
import OrderConfirmation from './OrderConfirmation';

function Checkout({ cartItems = [], onCheckout }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [customerData, setCustomerData] = useState(null);
  const [deliveryData, setDeliveryData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const steps = [
    { id: 1, label: 'Customer Details' },
    { id: 2, label: 'Delivery' },
    { id: 3, label: 'Payment' },
    { id: 4, label: 'Confirmation' }
  ];

  const handleCustomerSubmit = (data) => {
    setCustomerData(data);
    setCurrentStep(2);
  };

  const handleDeliverySubmit = (data) => {
    setDeliveryData(data);
    setCurrentStep(3);
  };

  const handlePaymentSubmit = (data) => {
    setPaymentData(data);
    setCurrentStep(4);
  };

  const handleConfirmOrder = () => {
    const completeOrder = {
      customer: customerData,
      delivery: deliveryData,
      payment: paymentData,
      items: cartItems,
      total: getTotalPrice()
    };
    setOrderConfirmed(true);
    if (onCheckout) {
      onCheckout(completeOrder);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  };

  const totalPrice = getTotalPrice();

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      
      {/* Step Indicator */}
      <div className="steps-indicator">
        {steps.map(step => (
          <div key={step.id} className={`step ${currentStep >= step.id ? 'active' : ''} ${currentStep === step.id ? 'current' : ''}`}>
            <div className="step-number">{step.id}</div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>

      <div className="checkout-container">
        <div className="checkout-form">
          {/* Step 1: Customer Details */}
          {currentStep === 1 && (
            <CustomerDetails onSubmit={handleCustomerSubmit} />
          )}

          {/* Step 2: Delivery Details */}
          {currentStep === 2 && (
            <DeliveryDetails onSubmit={handleDeliverySubmit} customerData={customerData} />
          )}

          {/* Step 3: Payment Options */}
          {currentStep === 3 && (
            <PaymentOptions onSubmit={handlePaymentSubmit} />
          )}

          {/* Step 4: Order Confirmation */}
          {currentStep === 4 && (
            <OrderConfirmation 
              customerData={customerData}
              deliveryData={deliveryData}
              paymentData={paymentData}
              cartItems={cartItems}
              totalPrice={totalPrice}
              onConfirm={handleConfirmOrder}
            />
          )}

          {/* Navigation Buttons */}
          <div className="checkout-buttons">
            {currentStep > 1 && (
              <button className="btn-previous" onClick={handlePreviousStep}>
                ← Back
              </button>
            )}
            {currentStep === 4 && !orderConfirmed && (
              <button className="btn-complete" onClick={handleConfirmOrder}>
                Complete Purchase
              </button>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="items-list">
            {cartItems && cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="item-summary">
                  <span>{item.name} x {item.quantity || 1}</span>
                  <span>${((item.price * (item.quantity || 1)).toFixed(2))}</span>
                </div>
              ))
            ) : (
              <p>No items in cart</p>
            )}
          </div>
          <div className="summary-total">
            <strong>Total: ${totalPrice.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
