import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import api from '../api/axios';
import Loader from '../components/common/Loader';
import './CategoriesPage.css';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await api.get('/categories');
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (err) {
        console.error('فشل جلب التصنيفات:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  return (
    <div className="categories-page">
      <div className="categories-hero">
        <div className="container">
          <h1 className="cat-page-title">تصنيفات العطور الراقية</h1>
          <p className="cat-page-sub">
            اكتشف مجموعاتنا الفاخرة المصنفة بعناية لتلبي كافة الأذواق والمناسبات
          </p>
        </div>
      </div>

      <div className="container cat-page-content">
        {loading ? (
          <Loader text="جاري تحميل التصنيفات..." />
        ) : (
          <div className="cats-cards-grid">
            {categories.map((cat) => (
              <div key={cat._id} className="cat-full-card">
                <div className="cat-card-image">
                  <img src={cat.image} alt={cat.name} />
                  <div className="cat-card-overlay"></div>
                </div>

                <div className="cat-card-details">
                  <h2 className="cat-item-title">{cat.name}</h2>
                  <p className="cat-item-desc">{cat.description}</p>

                  <Link
                    to={`/catalog?category=${cat._id}`}
                    className="btn-gold cat-browse-btn"
                  >
                    <span>تصفح عطور {cat.name}</span>
                    <FiArrowLeft />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;
