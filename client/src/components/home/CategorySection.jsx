import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import api from '../../api/axios';
import './CategorySection.css';

const CategorySection = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await api.get('/categories');
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (err) {
        console.error('فشل جلب التصنيفات:', err);
      }
    };

    fetchCats();
  }, []);

  return (
    <section className="categories-home-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">التصنيفات الراقية</span>
          <h2 className="section-title">تصفح العطور حسب ذوقك</h2>
          <p className="section-subtitle">
            خيارات تناسب مختلف الشخصيات والمناسبات، من النفحات الشرقية الثقيلة إلى الروائح الصيفية المنعشة
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/catalog?category=${cat._id}`}
              className="category-card"
            >
              <div className="category-img-wrapper">
                <img src={cat.image} alt={cat.name} className="category-bg-img" />
                <div className="category-overlay"></div>
              </div>
              <div className="category-card-content">
                <span className="cat-badge">تشكيلة حصرية</span>
                <h3 className="category-name">{cat.name}</h3>
                <p className="category-desc">{cat.description}</p>
                <div className="category-action-link">
                  <span>استكشف المجموعة</span>
                  <FiArrowLeft />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
