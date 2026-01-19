import React, { useState } from 'react';
import './DeliveryDetails.css';

const DeliveryDetails = ({ onSubmit, customerData }) => {
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [deliveryTime, setDeliveryTime] = useState('anytime');
  
  const deliveryOptions = [
    { id: 'standard', name: 'Standard Delivery', price: 5.99, time: '3-5 business days' },
    { id: 'express', name: 'Express Delivery', price: 12.99, time: '1-2 business days' },
    { id: 'same-day', name: 'Same Day Delivery', price: 19.99, time: 'Today (if ordered before 2 PM)' }
  ];

  const timeSlots = [
    { id: 'anytime', label: 'Anytime' },
    { id: 'morning', label: 'Morning (9 AM - 12 PM)' },
    { id: 'afternoon', label: 'Afternoon (12 PM - 4 PM)' },
    { id: 'evening', label: 'Evening (4 PM - 8 PM)' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedOption = deliveryOptions.find(opt => opt.id === deliveryOption);
    onSubmit({
      deliveryOption,
      deliveryTime,
      deliveryPrice: selectedOption.price
    });
  };

  return (
    <form onSubmit={handleSubmit} className="delivery-details">
      <h3>Delivery Options</h3>
      
      <div className="delivery-options">
        {deliveryOptions.map(option => (
          <div 
            key={option.id} 
            className={`delivery-option ${deliveryOption === option.id ? 'selected' : ''}`}
            onClick={() => setDeliveryOption(option.id)}
          >
            <div className="option-header">
              <input
                type="radio"
                id={option.id}
                name="delivery"
                checked={deliveryOption === option.id}
                onChange={() => setDeliveryOption(option.id)}
              />
              <label htmlFor={option.id}>
                <span className="option-name">{option.name}</span>
                <span className="option-price">${option.price}</span>
              </label>
            </div>
            <p className="option-time">{option.time}</p>
          </div>
        ))}
      </div>

      <div className="delivery-time">
        <h4>Preferred Delivery Time</h4>
        <div className="time-slots">
          {timeSlots.map(slot => (
            <div 
              key={slot.id} 
              className={`time-slot ${deliveryTime === slot.id ? 'selected' : ''}`}
              onClick={() => setDeliveryTime(slot.id)}
            >
              <input
                type="radio"
                id={slot.id}
                name="delivery-time"
                checked={deliveryTime === slot.id}
                onChange={() => setDeliveryTime(slot.id)}
              />
              <label htmlFor={slot.id}>{slot.label}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="delivery-boy-info">
        <h4>Delivery Executive</h4>
        <div className="boy-details">
          <div className="boy-avatar">🚴</div>
          <div className="boy-info">
            <p><strong>Name:</strong> Rajesh Kumar</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Rating:</strong> ⭐⭐⭐⭐⭐ (4.9)</p>
            <p><strong>Vehicle:</strong> Honda Activa</p>
          </div>
        </div>
        <p className="delivery-note">
          Your delivery executive will contact you 30 minutes before arrival.
        </p>
      </div>

      <button type="submit" className="form-submit-btn">Continue to Payment</button>
    </form>
  );
};

export default DeliveryDetails;