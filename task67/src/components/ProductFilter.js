import React, { useState } from 'react';
import './ProductFilter.css';

const ProductFilter = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: [0, 500],
    rating: 0,
    sortBy: 'featured',
    inStock: false,
    onSale: false
  });

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'home', name: 'Home & Kitchen' },
    { id: 'sports', name: 'Sports' },
    { id: 'books', name: 'Books' }
  ];

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Customer Rating' },
    { id: 'newest', name: 'Newest Arrivals' },
    { id: 'bestseller', name: 'Bestsellers' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (min, max) => {
    const newFilters = { ...filters, priceRange: [min, max] };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      category: 'all',
      priceRange: [0, 500],
      rating: 0,
      sortBy: 'featured',
      inStock: false,
      onSale: false
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  return (
    <div className="product-filter">
      <div className="filter-header">
        <h3>Filters</h3>
        <button onClick={resetFilters} className="reset-btn">
          Reset All
        </button>
      </div>

      <div className="filter-section">
        <h4>Category</h4>
        <div className="category-list">
          {categories.map(category => (
            <div 
              key={category.id}
              className={`category-item ${filters.category === category.id ? 'selected' : ''}`}
              onClick={() => handleFilterChange('category', category.id)}
            >
              {category.name}
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-range">
          <div className="price-display">
            <span>${filters.priceRange[0]}</span>
            <span>to</span>
            <span>${filters.priceRange[1]}</span>
          </div>
          <div className="slider-container">
            <input
              type="range"
              min="0"
              max="500"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(parseInt(e.target.value), filters.priceRange[1])}
              className="slider"
            />
            <input
              type="range"
              min="0"
              max="500"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(filters.priceRange[0], parseInt(e.target.value))}
              className="slider"
            />
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h4>Customer Rating</h4>
        <div className="rating-filter">
          {[4, 3, 2, 1].map(rating => (
            <div 
              key={rating}
              className={`rating-option ${filters.rating === rating ? 'selected' : ''}`}
              onClick={() => handleFilterChange('rating', rating)}
            >
              <div className="stars">
                {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
              </div>
              <span>& above</span>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Sort By</h4>
        <div className="sort-options">
          {sortOptions.map(option => (
            <div 
              key={option.id}
              className={`sort-option ${filters.sortBy === option.id ? 'selected' : ''}`}
              onClick={() => handleFilterChange('sortBy', option.id)}
            >
              {option.name}
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Other Filters</h4>
        <div className="checkbox-filters">
          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => handleFilterChange('inStock', e.target.checked)}
            />
            <span>In Stock Only</span>
          </label>
          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={filters.onSale}
              onChange={(e) => handleFilterChange('onSale', e.target.checked)}
            />
            <span>On Sale</span>
          </label>
          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={filters.freeShipping}
              onChange={(e) => handleFilterChange('freeShipping', e.target.checked)}
            />
            <span>Free Shipping</span>
          </label>
        </div>
      </div>

      <div className="active-filters">
        <h4>Active Filters:</h4>
        <div className="filter-tags">
          {filters.category !== 'all' && (
            <span className="filter-tag">
              {categories.find(c => c.id === filters.category)?.name}
              <button onClick={() => handleFilterChange('category', 'all')}>×</button>
            </span>
          )}
          {filters.rating > 0 && (
            <span className="filter-tag">
              {filters.rating}+ Stars
              <button onClick={() => handleFilterChange('rating', 0)}>×</button>
            </span>
          )}
          {filters.inStock && (
            <span className="filter-tag">
              In Stock
              <button onClick={() => handleFilterChange('inStock', false)}>×</button>
            </span>
          )}
          {filters.onSale && (
            <span className="filter-tag">
              On Sale
              <button onClick={() => handleFilterChange('onSale', false)}>×</button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;