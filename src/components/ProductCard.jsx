import React from 'react';
import './ProductCard.css';

const ProductCard = ({ title, category, price, imageColor }) => {
  return (
    <div className="product-card glass-panel">
      <div className="product-image" style={{ background: imageColor }}>
        {/* Placeholder for product preview */}
        <span className="product-category-badge">{category}</span>
      </div>
      <div className="product-details">
        <h3 className="product-title">{title}</h3>
        <div className="product-footer">
          <span className="product-price">{price}</span>
          <button className="btn-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
