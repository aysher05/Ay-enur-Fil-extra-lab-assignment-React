import React from 'react';
import './ProductCard.css';

const ProductCard = () => {
  return (
    <div className="card-assignment-wrapper">
        <h1>Product Card Styling Assignment</h1>
        
        
        <div className="card">
            <h2>Product Name</h2>
            <p className="price">Price: $99</p>
            <p className="description">Description: A great product!</p>
        </div>
    </div>
  );
};

export default ProductCard;