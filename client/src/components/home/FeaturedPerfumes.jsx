import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import api from '../../api/axios';
import PerfumeGrid from '../perfumes/PerfumeGrid';
import './FeaturedPerfumes.css';

const FeaturedPerfumes = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/perfumes/featured?limit=8');
        if (res.data.success) {
          setFeatured(res.data.data);
        }
      } catch (err) {
        console.error('فشل جلب العطور المميزة:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="featured-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">مجموعة النخبة</span>
          <h2 className="section-title">العطور الأكثر تميزاً وطلباً</h2>
          <p className="section-subtitle">
            نخبة من أروع العطور العالمية التي تحظى بثقة وإعجاب عشاق الفخامة والروائح الآسرة
          </p>
        </div>

        <PerfumeGrid perfumes={featured} loading={loading} />

        <div className="featured-bottom-action">
          <Link to="/catalog" className="btn-purple see-all-btn">
            <span>تصفح جميع العطور في الكتالوج</span>
            <FiArrowLeft />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPerfumes;
