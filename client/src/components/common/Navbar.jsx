import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiSearch, FiPhoneCall } from 'react-icons/fi';
import { GiPerfumeBottle } from 'react-icons/gi';
import './Navbar.css';

const Navbar = ({ onOpenSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* الشعار */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <GiPerfumeBottle className="logo-icon" />
          <div className="logo-text">
            <span className="brand-name">الجبيري</span>
            <span className="brand-sub">للعطور الفاخرة</span>
          </div>
        </Link>

        {/* قائمة الروابط للشاشات الكبيرة */}
        <nav className={`navbar-nav ${isOpen ? 'active' : ''}`}>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
            الرئيسية
          </NavLink>
          <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
            كتالوج العطور
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
            التصنيفات
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
            من نحن
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
            تواصل معنا
          </NavLink>
        </nav>

        {/* أزرار العمليات السريعة */}
        <div className="navbar-actions">
          <button className="icon-btn search-btn" onClick={onOpenSearch} title="بحث في العطور">
            <FiSearch />
          </button>
          
          <a
            href="https://wa.me/966500000000?text=مرحباً%20الجبيري%20للعطور،%20أود%20الاستفسار%20عن%20عطوركم"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold nav-whatsapp-btn"
          >
            <FiPhoneCall />
            <span>طلب واتساب</span>
          </a>

          {/* زر الموبايل */}
          <button className="mobile-toggle-btn" onClick={() => setIsOpen(!isOpen)} aria-label="القائمة">
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
