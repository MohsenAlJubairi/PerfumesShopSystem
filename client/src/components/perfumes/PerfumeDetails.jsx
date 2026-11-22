import React, { useState } from 'react';
import { FaWhatsapp, FaShieldAlt, FaTruck, FaUndo, FaStar } from 'react-icons/fa';
import StarRating from '../common/StarRating';
import { formatPrice } from '../../utils/helpers';
import './PerfumeDetails.css';

const PerfumeDetails = ({ perfume }) => {
  if (!perfume) return null;

  const images = perfume.images && perfume.images.length > 0
    ? perfume.images
    : ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80'];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState(
    perfume.sizes && perfume.sizes.length > 0 ? perfume.sizes[0] : null
  );

  const currentPrice = selectedSize ? selectedSize.price : perfume.price;

  const orderMessage = encodeURIComponent(
    `مرحباً الجبيري للعطور، أود طلب عطر "${perfume.name}"${
      selectedSize ? ` بحجم ${selectedSize.size} مل` : ''
    } بسعر ${currentPrice} ر.س. أرجو تزويدي بتفاصيل التوصيل والدفع.`
  );

  return (
    <div className="perfume-details-container">
      {/* المعرض الجانبي للصور */}
      <div className="details-gallery">
        <div className="main-image-box">
          <img src={activeImage} alt={perfume.name} className="active-img" />
          {perfume.isFeatured && <span className="gallery-badge">عطر مميز ✨</span>}
        </div>
        {images.length > 1 && (
          <div className="thumbnails-row">
            {images.map((img, index) => (
              <div
                key={index}
                className={`thumb-box ${activeImage === img ? 'selected' : ''}`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt={`${perfume.name} ${index + 1}`} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* تفاصيل العطر والطلب */}
      <div className="details-info">
        {perfume.brand && (
          <div className="details-brand">
            <span>العلامة التجارية:</span>
            <strong>{perfume.brand.name}</strong>
          </div>
        )}

        <h1 className="details-title">{perfume.name}</h1>

        <div className="details-rating-row">
          <StarRating rating={perfume.rating || 4.8} size={18} />
          <span className="reviews-count">تقييم ممتاز (الأعلى طلباً)</span>
          {perfume.category && (
            <span className="badge-purple">{perfume.category.name}</span>
          )}
        </div>

        <div className="details-price-box">
          <span className="price-title">السعر:</span>
          <span className="details-price-value">{formatPrice(currentPrice)}</span>
          <span className="tax-inclusive">شامل ضريبة القيمة المضافة</span>
        </div>

        {/* الأحجام المتوفرة */}
        {perfume.sizes && perfume.sizes.length > 0 && (
          <div className="sizes-section">
            <h4 className="sizes-title">الأحجام المتوفرة:</h4>
            <div className="sizes-buttons">
              {perfume.sizes.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`size-btn ${selectedSize?.size === s.size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(s)}
                >
                  <span className="size-ml">{s.size} مل</span>
                  <span className="size-price">{formatPrice(s.price)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* زر الطلب المباشر عبر واتساب */}
        <div className="details-actions">
          <a
            href={`https://wa.me/966500000000?text=${orderMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold order-wa-btn"
          >
            <FaWhatsapp className="btn-icon" />
            <span>طلب العطر الآن عبر واتساب</span>
          </a>
        </div>

        {/* الوصف والمكونات */}
        <div className="details-description">
          <h3>عن هذا العطر</h3>
          <p>{perfume.description}</p>
        </div>

        {/* مزايا وضمانات المتجر */}
        <div className="guarantees-grid">
          <div className="guarantee-item">
            <FaShieldAlt className="guarantee-icon" />
            <div>
              <h5>أصلي 100% مضمون</h5>
              <p>نضمن أصالة جميع عطورنا ومصادرها المعتمدة</p>
            </div>
          </div>
          <div className="guarantee-item">
            <FaTruck className="guarantee-icon" />
            <div>
              <h5>توصيل سريع وآمن</h5>
              <p>شحن سريع لجميع مدن ومناطق المملكة</p>
            </div>
          </div>
          <div className="guarantee-item">
            <FaUndo className="guarantee-icon" />
            <div>
              <h5>ضمان ذهبي للاستبدال</h5>
              <p>سياسة مرنة تضمن رضاكم التام</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfumeDetails;
