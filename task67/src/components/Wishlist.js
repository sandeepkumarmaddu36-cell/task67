import React, { useState } from 'react';
import './Wishlist.css';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      image: null,
      inStock: true,
      addedDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      image: null,
      inStock: true,
      addedDate: '2024-01-10'
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      price: 89.99,
      image: null,
      inStock: false,
      addedDate: '2024-01-05'
    }
  ]);

  const removeFromWishlist = (productId) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== productId));
  };

  const moveToCart = (product) => {
    alert(`${product.name} added to cart!`);
    removeFromWishlist(product.id);
  };

  return (
    <div className="wishlist">
      <div className="wishlist-header">
        <h2>My Wishlist</h2>
        <span className="wishlist-count">{wishlistItems.length} items</span>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-icon">💝</div>
          <h3>Your wishlist is empty</h3>
          <p>Save items you love for later</p>
          <button className="browse-btn">Browse Products</button>
        </div>
      ) : (
        <>
          <div className="wishlist-actions">
            <button className="share-wishlist">📤 Share Wishlist</button>
            <button className="clear-wishlist" onClick={() => setWishlistItems([])}>
              🗑️ Clear All
            </button>
          </div>

          <div className="wishlist-items">
            {wishlistItems.map(item => (
              <div key={item.id} className="wishlist-item">
                <div className="item-image">
                  {item.image && item.image.trim() && (
                    <img src={item.image} alt={item.name} />
                  )}
                  {!item.inStock && <span className="out-of-stock">Out of Stock</span>}
                </div>
                
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <div className="item-price">${item.price.toFixed(2)}</div>
                  <div className="item-added">Added on: {item.addedDate}</div>
                  <div className="item-status">
                    {item.inStock ? (
                      <span className="in-stock">In Stock ✓</span>
                    ) : (
                      <span className="notify-btn">Notify When Available</span>
                    )}
                  </div>
                </div>

                <div className="item-actions">
                  <button 
                    className="move-to-cart"
                    onClick={() => moveToCart(item)}
                    disabled={!item.inStock}
                  >
                    🛒 Add to Cart
                  </button>
                  <button 
                    className="remove-item"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="wishlist-summary">
            <div className="summary-item">
              <span>Total Items:</span>
              <span>{wishlistItems.length}</span>
            </div>
            <div className="summary-item">
              <span>Total Value:</span>
              <span>${wishlistItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
            </div>
            <button className="add-all-to-cart">
              Add All to Cart (${wishlistItems.filter(i => i.inStock).reduce((sum, item) => sum + item.price, 0).toFixed(2)})
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;