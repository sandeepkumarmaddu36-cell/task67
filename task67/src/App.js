import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductFilter from './components/ProductFilter';
import ProductSearch from './components/ProductSearch';
import ProductReviews from './components/ProductReviews';
import ProductComparison from './components/ProductComparison';
import Wishlist from './components/Wishlist';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import ShippingTracker from './components/ShippingTracker';
import NewsletterSignup from './components/NewsletterSignup';
import FlashSale from './components/FlashSale';
import OrderConfirmation from './components/OrderConfirmation';
import CustomerDetails from './components/CustomerDetails';
import DeliveryDetails from './components/DeliveryDetails';
import PaymentOptions from './components/PaymentOptions';
import OrderSummary from './components/OrderSummary';
import Invoice from './components/Invoice';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import './App.css';

// Sample products data
const initialProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    image: null,
    description: 'High-quality wireless headphones with noise cancellation',
    category: 'electronics',
    rating: 4.5,
    stock: 50,
    brand: 'SoundMax'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    image: null,
    description: 'Feature-rich smartwatch with health monitoring',
    category: 'electronics',
    rating: 4.8,
    stock: 30,
    brand: 'TechWear'
  },
  {
    id: 3,
    name: 'Gaming Mouse',
    price: 49.99,
    image: null,
    description: 'Precision gaming mouse with RGB lighting',
    category: 'electronics',
    rating: 4.3,
    stock: 100,
    brand: 'GamePro'
  },
  {
    id: 4,
    name: 'Laptop Stand',
    price: 39.99,
    image: null,
    description: 'Adjustable ergonomic laptop stand',
    category: 'home',
    rating: 4.2,
    stock: 75,
    brand: 'ErgoTech'
  },
  {
    id: 5,
    name: 'USB-C Hub',
    price: 29.99,
    image: null,
    description: '7-in-1 USB-C hub with multiple ports',
    category: 'electronics',
    rating: 4.4,
    stock: 60,
    brand: 'ConnectPro'
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    price: 89.99,
    image: null,
    description: 'RGB mechanical keyboard with blue switches',
    category: 'electronics',
    rating: 4.7,
    stock: 40,
    brand: 'KeyMaster'
  },
  {
    id: 7,
    name: 'Bluetooth Speaker',
    price: 79.99,
    image: null,
    description: 'Portable Bluetooth speaker with 360° sound',
    category: 'electronics',
    rating: 4.6,
    stock: 55,
    brand: 'SoundWave'
  },
  {
    id: 8,
    name: 'Fitness Tracker',
    price: 59.99,
    image: null,
    description: 'Waterproof fitness tracker with heart rate monitor',
    category: 'sports',
    rating: 4.1,
    stock: 80,
    brand: 'FitTech'
  }
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [showCart, setShowCart] = useState(false);
  const [currentStep, setCurrentStep] = useState('customer');
  const [customerInfo, setCustomerInfo] = useState(null);
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Cart functions
  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Wishlist functions
  const addToWishlist = (product) => {
    if (!wishlistItems.find(item => item.id === product.id)) {
      setWishlistItems([...wishlistItems, { ...product, addedDate: new Date().toISOString().split('T')[0] }]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== productId));
  };

  const moveToCartFromWishlist = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  // Filter functions
  const handleFilterChange = (filters) => {
    let filtered = [...products];

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }

    // In stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.stock > 0);
    }

    // Sort products
    switch(filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Assuming newer products have higher IDs
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // Featured (default)
        break;
    }

    setFilteredProducts(filtered);
  };

  // Search function
  const handleSearchResults = (results) => {
    setFilteredProducts(results);
  };

  // Checkout functions
  const handleCustomerSubmit = (customerData) => {
    setCustomerInfo(customerData);
    setCurrentStep('delivery');
  };

  const handleDeliverySubmit = (deliveryData) => {
    setDeliveryInfo(deliveryData);
    setCurrentStep('payment');
  };

  const handlePaymentSubmit = (paymentData) => {
    setPaymentMethod(paymentData.paymentMethod);
    
    // Create and set order data
    const order = {
      cartItems,
      total: getCartTotal(),
      customer: customerInfo,
      delivery: deliveryInfo,
      payment: paymentData.paymentMethod,
      orderId: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      date: new Date().toISOString()
    };
    
    setOrderData(order);
    setOrderConfirmed(true);
    setCurrentStep('confirmation');
    setCartItems([]);
  };

  const handlePlaceOrder = () => {
    const order = {
      cartItems,
      total: getCartTotal(),
      customer: customerInfo,
      delivery: deliveryInfo,
      payment: paymentMethod,
      orderId: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      date: new Date().toISOString()
    };
    
    setOrderData(order);
    setOrderConfirmed(true);
    setCurrentStep('confirmation');
    setCartItems([]);
  };

  // Clear filters
  const clearFilters = () => {
    setFilteredProducts(products);
  };

  return (
    <Router>
      <div className="App">
        <Header 
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          wishlistCount={wishlistItems.length}
          onCartClick={() => setShowCart(!showCart)}
          onWishlistClick={() => setCurrentStep('wishlist')}
          onSearch={(query) => {
            setSearchQuery(query);
            if (query.trim() === '') {
              setFilteredProducts(products);
            }
          }}
        />
        
        <main className="main-content">
          <div className="container">
            <Routes>
              {/* Home Page */}
              <Route path="/" element={
                <>
                  <FlashSale />
                  <NewsletterSignup />
                  <ProductSearch 
                    products={products}
                    onSearchResults={handleSearchResults}
                  />
                  <div className="products-section">
                    <ProductFilter onFilterChange={handleFilterChange} />
                    <ProductList 
                      products={filteredProducts}
                      addToCart={addToCart}
                      addToWishlist={addToWishlist}
                      wishlistItems={wishlistItems}
                    />
                  </div>
                </>
              } />

              {/* Products Page */}
              <Route path="/products" element={
                <div className="products-section">
                  <ProductSearch 
                    products={products}
                    onSearchResults={handleSearchResults}
                  />
                  <div className="products-layout">
                    <ProductFilter onFilterChange={handleFilterChange} />
                    <ProductList 
                      products={filteredProducts}
                      addToCart={addToCart}
                      addToWishlist={addToWishlist}
                      wishlistItems={wishlistItems}
                    />
                  </div>
                </div>
              } />

              {/* Product Details Page */}
              <Route path="/product/:id" element={
                <div className="product-details-page">
                  <div className="product-main">
                    {/* Product details would go here */}
                    <h2>Product Details</h2>
                    <p>Select a product from the list to view details</p>
                  </div>
                  <div className="product-sidebar">
                    <ProductReviews productId={1} />
                  </div>
                </div>
              } />

              {/* Wishlist Page */}
              <Route path="/wishlist" element={
                <Wishlist 
                  wishlistItems={wishlistItems}
                  removeFromWishlist={removeFromWishlist}
                  moveToCart={moveToCartFromWishlist}
                  clearWishlist={() => setWishlistItems([])}
                />
              } />

              {/* Cart Page */}
              <Route path="/cart" element={
                <div className="cart-page">
                  <div className="cart-main">
                    <h2>Shopping Cart</h2>
                    {cartItems.length === 0 ? (
                      <div className="empty-cart">
                        <p>Your cart is empty</p>
                        <Link to="/products" className="continue-shopping">
                          Continue Shopping
                        </Link>
                      </div>
                    ) : (
                      <Cart
                        cartItems={cartItems}
                        removeFromCart={removeFromCart}
                        updateQuantity={updateQuantity}
                        total={getCartTotal()}
                      />
                    )}
                  </div>
                  <div className="cart-sidebar">
                    <OrderSummary cartItems={cartItems} total={getCartTotal()} />
                    <Link to="/checkout" className="checkout-link">
                      Proceed to Checkout
                    </Link>
                  </div>
                </div>
              } />

              {/* Checkout Flow */}
              <Route path="/checkout" element={
                <div className="checkout-flow">
                  <div className="checkout-progress">
                    <div className={`step ${currentStep === 'customer' ? 'active' : ''}`}>
                      1. Customer Details
                    </div>
                    <div className={`step ${currentStep === 'delivery' ? 'active' : ''}`}>
                      2. Delivery
                    </div>
                    <div className={`step ${currentStep === 'payment' ? 'active' : ''}`}>
                      3. Payment
                    </div>
                    <div className={`step ${currentStep === 'confirmation' ? 'active' : ''}`}>
                      4. Confirmation
                    </div>
                  </div>

                  {currentStep === 'customer' && (
                    <div className="checkout-step">
                      <h2>Customer Information</h2>
                      <CustomerDetails onSubmit={handleCustomerSubmit} />
                    </div>
                  )}

                  {currentStep === 'delivery' && (
                    <div className="checkout-step">
                      <h2>Delivery Options</h2>
                      <DeliveryDetails onSubmit={handleDeliverySubmit} />
                    </div>
                  )}

                  {currentStep === 'payment' && (
                    <div className="checkout-step">
                      <h2>Payment Method</h2>
                      <div className="checkout-grid">
                        <div className="checkout-main">
                          <PaymentOptions onSubmit={handlePaymentSubmit} />
                        </div>
                        <div className="checkout-sidebar">
                          <OrderSummary cartItems={cartItems} total={getCartTotal()} />
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 'confirmation' && orderData && (
                    <OrderConfirmation 
                      orderDetails={orderData}
                      onContinue={() => {
                        setCurrentStep('home');
                        window.location.href = '/';
                      }}
                    />
                  )}
                </div>
              } />

              {/* Track Order */}
              <Route path="/track" element={
                <ShippingTracker orderId="TRK-123456789" />
              } />

              {/* Compare Products */}
              <Route path="/compare" element={
                <ProductComparison />
              } />

              {/* Invoice */}
              <Route path="/invoice/:orderId" element={
                <Invoice 
                  order={orderData}
                  customer={customerInfo || {}}
                  delivery={deliveryInfo || {}}
                  payment={paymentMethod || 'cod'}
                />
              } />

              {/* About Page */}
              <Route path="/about" element={
                <div className="about-page">
                  <h2>About Us</h2>
                  <p>Welcome to our online store!</p>
                </div>
              } />

              {/* Contact Page */}
              <Route path="/contact" element={
                <div className="contact-page">
                  <h2>Contact Us</h2>
                  <p>Get in touch with our support team.</p>
                </div>
              } />
            </Routes>
          </div>
        </main>

        {/* Floating Cart Sidebar */}
        {showCart && (
          <div className="cart-sidebar-overlay">
            <div className="cart-sidebar-container">
              <Cart
                cartItems={cartItems}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
                total={getCartTotal()}
                onClose={() => setShowCart(false)}
              />
            </div>
          </div>
        )}

        <Footer />
      </div>
    </Router>
  );
}

export default App;