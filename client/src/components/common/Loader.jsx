import React from 'react';
import { GiPerfumeBottle } from 'react-icons/gi';
import './Loader.css';

const Loader = ({ text = 'جاري التحميل...' }) => {
  return (
    <div className="loader-container">
      <div className="loader-box">
        <GiPerfumeBottle className="pulse-bottle" />
        <div className="loader-spinner"></div>
        {text && <p className="loader-text">{text}</p>}
      </div>
    </div>
  );
};

export default Loader;
