import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { GiPerfumeBottle } from 'react-icons/gi';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <section className="hero-section">
      <div className="hero-decorations">
        <div className="glow-circle gold-glow"></div>
        <div className="glow-circle purple-glow"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-tag">
            <GiPerfumeBottle className="tag-icon" />
            <span>الجبيري للعطور الفاخرة • أصالة وتميز</span>
          </div>

          <h1 className="hero-title">
            سحر العطور الفاخرة <br />
            <span className="gold-gradient-text">يخلّد حضورك وأناقتك</span>
          </h1>

          <p className="hero-desc">
            مجموعتنا المختارة بعناية فائقة من أرقى بيوت العطور العالمية والشرقية.
            نقدم لك تجربة حسية استثنائية تأسر الحواس وتعبر عن ذوقك الرفيع.
          </p>

          <div className="hero-actions">
            <Link to="/catalog" className="btn-gold hero-cta-btn">
              <span>استكشف الكتالوج الكامل</span>
              <FiArrowLeft className="cta-arrow" />
            </Link>
            <Link to="/contact" className="btn-outline-gold hero-contact-btn">
              تواصل مع خبير العطور
            </Link>
          </div>

          <div className="hero-features-list">
            <div className="hero-feat-item">
              <FiCheckCircle className="feat-check" />
              <span>عطور أصلية 100%</span>
            </div>
            <div className="hero-feat-item">
              <FiCheckCircle className="feat-check" />
              <span>شحن سريع لجميع المدن</span>
            </div>
            <div className="hero-feat-item">
              <FiCheckCircle className="feat-check" />
              <span>خدمة عملاء راقية</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="bottle-showcase">
              <img
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80"
                alt="عطر فاخر"
                className="showcase-img"
              />
              <div className="floating-badge top-right">
                <span className="badge-star">★ 4.9</span>
                <span className="badge-label">تقييم النخبة</span>
              </div>
              <div className="floating-badge bottom-left">
                <span className="badge-highlight">ضمان ذهبي</span>
                <span className="badge-label">أصلي ومضمون</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
