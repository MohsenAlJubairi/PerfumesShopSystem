import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaEye } from 'react-icons/fa';
import StarRating from '../common/StarRating';
import { formatPrice } from '../../utils/helpers';
import './PerfumeCard.css';

const PerfumeCard = ({ perfume }) => {
  if (!perfume) return null;

  const mainImage =
    perfume.images && perfume.images.length > 0
      ? perfume.images[0]
      : 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80';

  const whatsappMessage = encodeURIComponent(
    `مرحباً الجبيري للعطور، أود الاستفسار عن عطر "${perfume.name}" بسعر ${perfume.price} ريال.`
  );

  return (
    <div className="perfume-card">
      {/* شارة التميز أو التصنيف */}
      <div className="card-badges">
        {perfume.isFeatured && <span className="badge-featured">مميز ✨</span>}
        {perfume.category && (
          <span className="badge-cat">{perfume.category.name}</span>
        )}
      </div>

      {/* قسم الصورة مع تأثير التكبير وأزرار الإجراء السريع */}
      <div className="card-image-wrapper">
        <Link to={`/perfume/${perfume.slug}`}>
          <img
            src={mainImage}
            alt={perfume.name}
            className="perfume-image"
            loading="lazy"
          />
        </Link>
        <div className="card-overlay-actions">
          <Link
            to={`/perfume/${perfume.slug}`}
            className="action-btn view-btn"
            title="عرض التفاصيل"
          >
            <FaEye />
          </Link>
          <a
            href={`https://wa.me/966500000000?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn wa-btn"
            title="طلب سريع عبر واتساب"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* محتوى وتفاصيل الكارت */}
      <div className="card-content">
        {perfume.brand && (
          <span className="card-brand">{perfume.brand.name}</span>
        )}
        <h3 className="card-title">
          <Link to={`/perfume/${perfume.slug}`} title={perfume.name}>
            {perfume.name}
          </Link>
        </h3>

        <div className="card-rating">
          <StarRating rating={perfume.rating || 4.5} size={13} />
        </div>

        <div className="card-footer-info">
          <div className="card-price">
            <span className="price-label">السعر:</span>
            <span className="price-val">{formatPrice(perfume.price)}</span>
          </div>
          <Link to={`/perfume/${perfume.slug}`} className="details-link">
            التفاصيل ←
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PerfumeCard;
