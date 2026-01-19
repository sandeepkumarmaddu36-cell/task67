import React, { useState } from 'react';
import './ProductReviews.css';

const ProductReviews = ({ productId }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      userName: 'Alex Johnson',
      rating: 5,
      date: '2024-01-15',
      comment: 'Excellent product! Quality is top-notch and it exceeded my expectations.',
      verified: true,
      helpful: 24
    },
    {
      id: 2,
      userName: 'Sarah Miller',
      rating: 4,
      date: '2024-01-10',
      comment: 'Good value for money. Works perfectly as described.',
      verified: true,
      helpful: 18
    },
    {
      id: 3,
      userName: 'Mike Chen',
      rating: 3,
      date: '2024-01-05',
      comment: 'Average product. Could be better for the price.',
      verified: false,
      helpful: 5
    }
  ]);

  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    name: '',
    email: ''
  });

  const [sortBy, setSortBy] = useState('recent');

  const ratingSummary = {
    5: 45,
    4: 30,
    3: 15,
    2: 5,
    1: 5
  };

  const averageRating = Object.entries(ratingSummary).reduce((acc, [stars, count]) => 
    acc + (parseInt(stars) * count), 0) / 100;

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const review = {
      id: reviews.length + 1,
      userName: newReview.name,
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      comment: newReview.comment,
      verified: false,
      helpful: 0
    };
    
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, title: '', comment: '', name: '', email: '' });
    alert('Review submitted successfully!');
  };

  const handleHelpful = (reviewId) => {
    setReviews(reviews.map(review =>
      review.id === reviewId ? { ...review, helpful: review.helpful + 1 } : review
    ));
  };

  const handleReport = (reviewId) => {
    alert('Review reported. Our team will review it shortly.');
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    switch(sortBy) {
      case 'helpful':
        return b.helpful - a.helpful;
      case 'rating-high':
        return b.rating - a.rating;
      case 'rating-low':
        return a.rating - b.rating;
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  return (
    <div className="product-reviews">
      <div className="reviews-header">
        <h2>Customer Reviews</h2>
        <div className="average-rating">
          <div className="rating-big">{averageRating.toFixed(1)}</div>
          <div className="rating-details">
            <div className="stars">
              {'★'.repeat(Math.floor(averageRating))}
              {averageRating % 1 >= 0.5 ? '½' : ''}
              {'☆'.repeat(5 - Math.ceil(averageRating))}
            </div>
            <p>Based on 100 reviews</p>
          </div>
        </div>
      </div>

      <div className="reviews-content">
        <div className="rating-distribution">
          <h4>Rating Breakdown</h4>
          {[5, 4, 3, 2, 1].map(stars => (
            <div key={stars} className="rating-bar">
              <div className="stars-small">{'★'.repeat(stars)}</div>
              <div className="bar-container">
                <div 
                  className="bar-fill" 
                  style={{ width: `${ratingSummary[stars]}%` }}
                ></div>
              </div>
              <span className="percentage">{ratingSummary[stars]}%</span>
            </div>
          ))}
        </div>

        <div className="reviews-list-section">
          <div className="reviews-controls">
            <div className="sort-options">
              <span>Sort by:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="recent">Most Recent</option>
                <option value="helpful">Most Helpful</option>
                <option value="rating-high">Highest Rating</option>
                <option value="rating-low">Lowest Rating</option>
              </select>
            </div>
            <button className="write-review-btn">✍️ Write a Review</button>
          </div>

          <div className="reviews-list">
            {sortedReviews.map(review => (
              <div key={review.id} className="review-item">
                <div className="review-header">
                  <div className="reviewer-info">
                    <div className="reviewer-avatar">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <h4>{review.userName}</h4>
                      <div className="review-meta">
                        <span className="stars">{'★'.repeat(review.rating)}</span>
                        <span className="date">{review.date}</span>
                        {review.verified && (
                          <span className="verified-badge">✓ Verified Purchase</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="review-content">
                  <p>{review.comment}</p>
                </div>

                <div className="review-footer">
                  <div className="helpful-actions">
                    <span>Was this review helpful?</span>
                    <button 
                      onClick={() => handleHelpful(review.id)}
                      className="helpful-btn"
                    >
                      👍 Yes ({review.helpful})
                    </button>
                    <button 
                      onClick={() => handleReport(review.id)}
                      className="report-btn"
                    >
                      Report
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="write-review-form">
        <h3>Write a Review</h3>
        <form onSubmit={handleReviewSubmit}>
          <div className="form-group">
            <label>Your Rating</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${star <= newReview.rating ? 'active' : ''}`}
                  onClick={() => setNewReview({...newReview, rating: star})}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              value={newReview.name}
              onChange={(e) => setNewReview({...newReview, name: e.target.value})}
              required
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={newReview.email}
              onChange={(e) => setNewReview({...newReview, email: e.target.value})}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Review Title</label>
            <input
              type="text"
              value={newReview.title}
              onChange={(e) => setNewReview({...newReview, title: e.target.value})}
              placeholder="Summarize your experience"
            />
          </div>

          <div className="form-group">
            <label>Your Review</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
              required
              rows="5"
              placeholder="Share your experience with this product..."
            />
          </div>

          <button type="submit" className="submit-review-btn">
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductReviews;