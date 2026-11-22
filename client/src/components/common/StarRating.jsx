import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './StarRating.css';

const StarRating = ({ rating = 5, showNumber = true, size = 16 }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(<FaStar key={i} className="star-icon filled" style={{ fontSize: size }} />);
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars.push(<FaStarHalfAlt key={i} className="star-icon half" style={{ fontSize: size }} />);
    } else {
      stars.push(<FaRegStar key={i} className="star-icon empty" style={{ fontSize: size }} />);
    }
  }

  return (
    <div className="star-rating-wrapper">
      <div className="stars-container">{stars}</div>
      {showNumber && <span className="rating-number">({Number(rating).toFixed(1)})</span>}
    </div>
  );
};

export default StarRating;
