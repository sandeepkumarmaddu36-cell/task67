import React, { useState, useEffect } from 'react';
import './ShippingTracker.css';

const ShippingTracker = ({ orderId }) => {
  const [trackingInfo, setTrackingInfo] = useState({
    orderId: orderId || 'TRK-123456789',
    status: 'out-for-delivery',
    estimatedDelivery: 'Today, 2-4 PM',
    currentLocation: 'Near your location',
    deliveryBoy: {
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      rating: 4.9,
      vehicle: 'Honda Activa'
    },
    timeline: [
      {
        id: 1,
        title: 'Order Placed',
        description: 'Your order has been received',
        time: 'Jan 20, 9:30 AM',
        completed: true
      },
      {
        id: 2,
        title: 'Order Confirmed',
        description: 'Seller has confirmed your order',
        time: 'Jan 20, 10:15 AM',
        completed: true
      },
      {
        id: 3,
        title: 'Packed',
        description: 'Your item has been packed',
        time: 'Jan 20, 11:45 AM',
        completed: true
      },
      {
        id: 4,
        title: 'Shipped',
        description: 'Package handed over to delivery partner',
        time: 'Jan 20, 2:30 PM',
        completed: true
      },
      {
        id: 5,
        title: 'Out for Delivery',
        description: 'Delivery executive is on the way',
        time: 'Jan 20, 3:45 PM',
        completed: true,
        current: true
      },
      {
        id: 6,
        title: 'Delivered',
        description: 'Package delivered successfully',
        time: 'Estimated 4:00 PM',
        completed: false
      }
    ]
  });

  const [liveLocation, setLiveLocation] = useState({
    lat: 28.6139,
    lng: 77.2090,
    accuracy: 100
  });

  const [eta, setEta] = useState('30 minutes');

  useEffect(() => {
    // Simulate live tracking updates
    const interval = setInterval(() => {
      setLiveLocation(prev => ({
        ...prev,
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleCallDeliveryBoy = () => {
    alert(`Calling ${trackingInfo.deliveryBoy.name}...`);
  };

  const handleLiveChat = () => {
    alert('Connecting to live support...');
  };

  const handleDelayDelivery = () => {
    const newTime = window.prompt('Reschedule delivery to (HH:MM):', '18:00');
    if (newTime) {
      alert(`Delivery rescheduled to ${newTime}`);
    }
  };

  return (
    <div className="shipping-tracker">
      <div className="tracker-header">
        <div className="header-left">
          <h2>Track Your Order</h2>
          <div className="order-info">
            <span className="order-id">Order ID: {trackingInfo.orderId}</span>
            <span className="delivery-estimate">
              📍 Estimated Delivery: {trackingInfo.estimatedDelivery}
            </span>
          </div>
        </div>
        <div className="status-badge">
          <span className={`status ${trackingInfo.status}`}>
            {trackingInfo.status.replace('-', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      <div className="tracker-content">
        <div className="tracker-left">
          <div className="delivery-boy-card">
            <div className="boy-header">
              <div className="boy-avatar">🚴‍♂️</div>
              <div className="boy-info">
                <h3>Your Delivery Executive</h3>
                <div className="boy-details">
                  <p><strong>Name:</strong> {trackingInfo.deliveryBoy.name}</p>
                  <p><strong>Phone:</strong> {trackingInfo.deliveryBoy.phone}</p>
                  <p><strong>Rating:</strong> ⭐ {trackingInfo.deliveryBoy.rating}/5</p>
                  <p><strong>Vehicle:</strong> {trackingInfo.deliveryBoy.vehicle}</p>
                </div>
              </div>
            </div>
            <div className="boy-actions">
              <button onClick={handleCallDeliveryBoy} className="call-btn">
                📞 Call Now
              </button>
              <button className="message-btn">
                💬 Send Message
              </button>
            </div>
          </div>

          <div className="live-location">
            <h3>Live Location</h3>
            <div className="map-container">
              {/* Simulated Map */}
              <div className="simulated-map">
                <div className="map-grid">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className="grid-cell"></div>
                  ))}
                </div>
                <div 
                  className="delivery-icon"
                  style={{
                    left: '70%',
                    top: '40%'
                  }}
                >
                  🚴
                </div>
                <div className="destination-icon">🏠</div>
              </div>
              <div className="location-info">
                <p><strong>Current Location:</strong> {trackingInfo.currentLocation}</p>
                <p><strong>ETA:</strong> {eta}</p>
                <p><strong>Distance:</strong> 2.5 km</p>
              </div>
            </div>
          </div>
        </div>

        <div className="tracker-right">
          <div className="timeline-section">
            <h3>Delivery Timeline</h3>
            <div className="timeline">
              {trackingInfo.timeline.map((step, index) => (
                <div key={step.id} className="timeline-item">
                  <div className={`timeline-marker ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}>
                    {step.completed ? '✓' : index + 1}
                  </div>
                  <div className="timeline-content">
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                    <span className="timeline-time">{step.time}</span>
                  </div>
                  {index < trackingInfo.timeline.length - 1 && (
                    <div className={`timeline-connector ${step.completed ? 'completed' : ''}`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="tracker-actions">
            <button onClick={handleLiveChat} className="chat-support">
              💬 Live Chat Support
            </button>
            <button onClick={handleDelayDelivery} className="delay-delivery">
              ⏰ Reschedule Delivery
            </button>
            <button className="share-track">
              📤 Share Tracking
            </button>
          </div>
        </div>
      </div>

      <div className="delivery-instructions">
        <h3>Delivery Instructions</h3>
        <div className="instructions-grid">
          <div className="instruction">
            <div className="instruction-icon">📦</div>
            <div>
              <h4>Safe Delivery</h4>
              <p>Contactless delivery option available</p>
            </div>
          </div>
          <div className="instruction">
            <div className="instruction-icon">🔒</div>
            <div>
              <h4>OTP Required</h4>
              <p>Share OTP with delivery executive</p>
            </div>
          </div>
          <div className="instruction">
            <div className="instruction-icon">⏰</div>
            <div>
              <h4>Delivery Window</h4>
              <p>You can reschedule if unavailable</p>
            </div>
          </div>
          <div className="instruction">
            <div className="instruction-icon">📞</div>
            <div>
              <h4>Contact Support</h4>
              <p>24/7 customer support available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingTracker;