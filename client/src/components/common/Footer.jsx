import React from 'react';
import { Link } from 'react-router-dom';
import { GiPerfumeBottle } from 'react-icons/gi';
import { FiPhone, FiMail, FiMapPin, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* العمود الأول: نبذة عن المتجر */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <GiPerfumeBottle className="footer-logo-icon" />
            <span className="footer-brand-name">الجبيري للعطور</span>
          </div>
          <p className="footer-desc">
            وجهتكم الأولى لأفخم وأرقى العطور العالمية والشرقية الأصلية 100%. ننتقي لكم روائح تخلّد الذكريات وتبرز تفردكم وأناقتكم في كل مناسبة.
          </p>
          <div className="footer-social">
            <a
              href="https://wa.me/966500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link whatsapp"
              title="تواصل عبر واتساب"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* العمود الثاني: روابط سريعة */}
        <div className="footer-col">
          <h3 className="footer-title">روابط سريعة</h3>
          <ul className="footer-links">
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/catalog">كتالوج العطور</Link></li>
            <li><Link to="/categories">التصنيفات</Link></li>
            <li><Link to="/about">من نحن</Link></li>
            <li><Link to="/contact">تواصل معنا</Link></li>
            <li><Link to="/login">لوحة التحكم</Link></li>
          </ul>
        </div>

        {/* العمود الثالث: التصنيفات */}
        <div className="footer-col">
          <h3 className="footer-title">تصنيفات العطور</h3>
          <ul className="footer-links">
            <li><Link to="/catalog?category=atwr-rjalyh">عطور رجالية</Link></li>
            <li><Link to="/catalog?category=atwr-nsaeyh">عطور نسائية</Link></li>
            <li><Link to="/catalog?category=atwr-lljnsyn">عطور للجنسين</Link></li>
            <li><Link to="/catalog">أحدث الإصدارات</Link></li>
            <li><Link to="/catalog">العطور الأكثر طلباً</Link></li>
          </ul>
        </div>

        {/* العمود الرابع: معلومات التواصل */}
        <div className="footer-col contact-col">
          <h3 className="footer-title">معلومات التواصل</h3>
          <ul className="contact-list">
            <li>
              <FiPhone className="contact-icon" />
              <span>+966 50 000 0000</span>
            </li>
            <li>
              <FiMail className="contact-icon" />
              <span>info@aljubairi-perfumes.com</span>
            </li>
            <li>
              <FiMapPin className="contact-icon" />
              <span>المملكة العربية السعودية، الرياض</span>
            </li>
            <li>
              <FiMessageSquare className="contact-icon" />
              <span>خدمة العملاء: يومياً 9:00 ص - 11:00 م</span>
            </li>
          </ul>
        </div>
      </div>

      {/* الشريط السفلي لحقوق النشر */}
      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>© {new Date().getFullYear()} الجبيري للعطور - جميع الحقوق محفوظة.</p>
          <p className="credit-text">صُمم بفخامة وشغف بعالم العطور 🌸</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
