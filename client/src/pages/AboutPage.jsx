import React from 'react';
import { Link } from 'react-router-dom';
import { GiPerfumeBottle, GiDiamondTrophy, GiSparkles } from 'react-icons/gi';
import { FiCheckCircle, FiAward, FiHeart, FiClock } from 'react-icons/fi';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* هيدر الصفحة */}
      <div className="about-hero">
        <div className="container">
          <span className="about-badge">الجبيري للعطور</span>
          <h1 className="about-title">قصتنا مع عالم الروائح والجاذبية</h1>
          <p className="about-subtitle">
            رحلة شغف وإتقان لصناعة ذكريات عطرية لا تُنسى في ذاكرة كل من يمر بك
          </p>
        </div>
      </div>

      <div className="container about-content">
        {/* قسم القصة والرؤية */}
        <div className="story-grid">
          <div className="story-text-col">
            <h2 className="story-heading">نبذة عن متجر الجبيري</h2>
            <p>
              تأسس <strong>الجبيري للعطور</strong> ليكون وجهة راقية لعشاق الفخامة والذوق الرفيع في المملكة العربية السعودية والخليج العربي. انطلقنا من إيمان عميق بأن العطر ليس مجرد رائحة زكية، بل هو توقيع شخصي يعبّر عن هوية الإنسان وحضوره ومزاجه.
            </p>
            <p>
              نحرص في الجبيري على انتقاء كل قطرة عطرية بعناية استثنائية من دور العطور العالمية المرموقة، مع الالتزام التام بأصالة المنتجات ومطابقتها لأعلى معايير الجودة العالمية.
            </p>

            <div className="story-highlights">
              <div className="story-hl-item">
                <FiAward className="hl-icon" />
                <div>
                  <h4>أصالة تامة 100%</h4>
                  <p>جميع العطور مستوردة من وكلاء وموزعين معتمدين رسمياً</p>
                </div>
              </div>
              <div className="story-hl-item">
                <FiHeart className="hl-icon" />
                <div>
                  <h4>شغف بالتميز</h4>
                  <p>فريقنا من خبراء العطور متواجد دائماً لمساعدتك في اختيار عطرك</p>
                </div>
              </div>
            </div>
          </div>

          <div className="story-image-col">
            <div className="about-img-frame">
              <img
                src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80"
                alt="عالم الجبيري للعطور"
              />
              <div className="experience-badge">
                <span className="exp-num">+10</span>
                <span className="exp-text">سنوات من الخبرة والشغف</span>
              </div>
            </div>
          </div>
        </div>

        {/* قيمنا ومبادئنا */}
        <div className="values-section">
          <div className="section-header">
            <span className="section-badge">مبادئنا</span>
            <h2 className="section-title">قيم نصنع بها الفارق</h2>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon-box">
                <GiSparkles />
              </div>
              <h3>النقاء والفخامة</h3>
              <p>
                نختار العطور ذات المكونات الطبيعية النقية وثبات الرائحة العالي لتستمتع بفوحان يدوم طوال اليوم.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon-box">
                <GiDiamondTrophy />
              </div>
              <h3>المصداقية المطلقة</h3>
              <p>
                علاقتنا مع عملائنا مبنية على الثقة والشفافية في كل منتج نعرضه وتفاصيل السعر والمكونات.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon-box">
                <GiPerfumeBottle />
              </div>
              <h3>التنوع والتفرد</h3>
              <p>
                نقدم تشكيلة متنوعة تلبي ذوق الرجل الشرقي والمرأة العصرية، بالإضافة إلى العطور النادرة والحصرية.
              </p>
            </div>
          </div>
        </div>

        {/* دعوة للتواصل والاستكشاف */}
        <div className="about-cta-banner">
          <div className="cta-banner-content">
            <h2>هل تبحث عن عطر يناسب شخصيتك أو مناسبتك القادمة؟</h2>
            <p>خبراء العطور لدينا مستعدون لمساعدتك في اختيار أفضل توليفة عطرية</p>
            <div className="cta-btns">
              <Link to="/catalog" className="btn-gold">
                استكشف الكتالوج
              </Link>
              <Link to="/contact" className="btn-outline-gold">
                تواصل معنا الآن
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
