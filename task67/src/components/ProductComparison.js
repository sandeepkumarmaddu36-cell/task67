import React, { useState } from 'react';
import './ProductComparison.css';

const ProductComparison = () => {
  const [comparisonProducts, setComparisonProducts] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      brand: 'SoundMax',
      price: 99.99,
      rating: 4.5,
      features: {
        battery: '20 hours',
        connectivity: 'Bluetooth 5.0',
        noiseCancellation: true,
        waterproof: true,
        warranty: '2 years'
      },
      image: null
    },
    {
      id: 2,
      name: 'Premium Headphones',
      brand: 'AudioPro',
      price: 149.99,
      rating: 4.8,
      features: {
        battery: '30 hours',
        connectivity: 'Bluetooth 5.2',
        noiseCancellation: true,
        waterproof: false,
        warranty: '3 years'
      },
      image: null
    },
    null, // Empty slot
    null  // Empty slot
  ]);

  const availableProducts = [
    { id: 3, name: 'Gaming Headset', brand: 'GamePro', price: 79.99 },
    { id: 4, name: 'Studio Headphones', brand: 'SoundStudio', price: 199.99 },
    { id: 5, name: 'Sports Earphones', brand: 'FitSound', price: 59.99 }
  ];

  const featuresList = [
    { key: 'battery', label: 'Battery Life' },
    { key: 'connectivity', label: 'Connectivity' },
    { key: 'noiseCancellation', label: 'Noise Cancellation' },
    { key: 'waterproof', label: 'Waterproof' },
    { key: 'warranty', label: 'Warranty' },
    { key: 'weight', label: 'Weight' },
    { key: 'charging', label: 'Charging Time' }
  ];

  const addProductToCompare = (product) => {
    const emptyIndex = comparisonProducts.findIndex(p => p === null);
    if (emptyIndex !== -1) {
      const newComparison = [...comparisonProducts];
      newComparison[emptyIndex] = {
        ...product,
        features: {
          battery: '25 hours',
          connectivity: 'Bluetooth 5.0',
          noiseCancellation: Math.random() > 0.5,
          waterproof: Math.random() > 0.5,
          warranty: '2 years',
          weight: '250g',
          charging: '2 hours'
        }
      };
      setComparisonProducts(newComparison);
    } else {
      alert('Maximum 4 products can be compared at once.');
    }
  };

  const removeProduct = (index) => {
    const newComparison = [...comparisonProducts];
    newComparison[index] = null;
    setComparisonProducts(newComparison);
  };

  const clearAll = () => {
    setComparisonProducts([null, null, null, null]);
  };

  return (
    <div className="product-comparison">
      <div className="comparison-header">
        <h2>Compare Products</h2>
        <div className="comparison-actions">
          <button className="clear-btn" onClick={clearAll}>
            🗑️ Clear All
          </button>
          <button className="print-btn">
            🖨️ Print Comparison
          </button>
        </div>
      </div>

      <div className="comparison-grid">
        <div className="features-column">
          <div className="feature-header">Features</div>
          {featuresList.map(feature => (
            <div key={feature.key} className="feature-row">
              {feature.label}
            </div>
          ))}
        </div>

        {comparisonProducts.map((product, index) => (
          <div key={index} className="product-column">
            {product ? (
              <>
                <div className="product-header">
                  <button 
                    className="remove-product"
                    onClick={() => removeProduct(index)}
                  >
                    ×
                  </button>
                  {product.image && product.image.trim() && (
                    <img src={product.image} alt={product.name} />
                  )}
                  <h4>{product.name}</h4>
                  <div className="product-brand">{product.brand}</div>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <div className="product-rating">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.ceil(product.rating))}
                    <span>({product.rating})</span>
                  </div>
                </div>
                
                <div className="product-features">
                  {featuresList.map(feature => (
                    <div key={feature.key} className="feature-value">
                      {typeof product.features[feature.key] === 'boolean' ? (
                        product.features[feature.key] ? '✓' : '✗'
                      ) : (
                        product.features[feature.key] || 'N/A'
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-slot">
                <div className="add-product-placeholder">
                  <div className="add-icon">+</div>
                  <p>Add Product</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="available-products">
        <h3>Available Products to Compare</h3>
        <div className="products-grid">
          {availableProducts.map(product => (
            <div key={product.id} className="available-product">
              <div className="product-info">
                <h4>{product.name}</h4>
                <div className="product-brand">{product.brand}</div>
                <div className="product-price">${product.price.toFixed(2)}</div>
              </div>
              <button 
                className="add-to-compare"
                onClick={() => addProductToCompare(product)}
              >
                + Add to Compare
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="comparison-summary">
        <h3>Comparison Summary</h3>
        <div className="summary-grid">
          {featuresList.map(feature => {
            const productsWithFeature = comparisonProducts
              .filter(p => p && p.features[feature.key])
              .length;
            
            return (
              <div key={feature.key} className="summary-item">
                <span>{feature.label}:</span>
                <span>{productsWithFeature}/{comparisonProducts.filter(p => p).length} products</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductComparison;