import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import api from '../api/axios';
import PerfumeDetails from '../components/perfumes/PerfumeDetails';
import PerfumeGrid from '../components/perfumes/PerfumeGrid';
import Loader from '../components/common/Loader';
import './PerfumeDetailPage.css';

const PerfumeDetailPage = () => {
  const { slug } = useParams();
  const [perfume, setPerfume] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPerfumeData = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/perfumes/${slug}`);
        if (res.data.success) {
          const currentPerfume = res.data.data;
          setPerfume(currentPerfume);

          // جلب عطور مشابهة من نفس التصنيف
          if (currentPerfume.category?._id) {
            const relRes = await api.get('/perfumes', {
              params: {
                category: currentPerfume.category._id,
                limit: 4,
              },
            });
            if (relRes.data.success) {
              setRelated(
                relRes.data.data.filter((p) => p._id !== currentPerfume._id)
              );
            }
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || 'تعذر تحميل بيانات العطر');
      } finally {
        setLoading(false);
      }
    };

    fetchPerfumeData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (loading) {
    return (
      <div className="container page-loader-wrapper">
        <Loader text="جاري استحضار تفاصيل العطر الفاخر..." />
      </div>
    );
  }

  if (error || !perfume) {
    return (
      <div className="container not-found-box">
        <h2>عذراً، لم نتمكن من العثور على هذا العطر</h2>
        <p>{error || 'قد يكون الرابط خاطئاً أو تم نقل العطر.'}</p>
        <Link to="/catalog" className="btn-gold">
          العودة للكتالوج
        </Link>
      </div>
    );
  }

  return (
    <div className="perfume-detail-page">
      <div className="container">
        {/* شريط المسار التنقلي Breadcrumb */}
        <div className="breadcrumb-nav">
          <Link to="/">الرئيسية</Link>
          <span>/</span>
          <Link to="/catalog">كتالوج العطور</Link>
          <span>/</span>
          {perfume.category && (
            <>
              <Link to={`/catalog?category=${perfume.category._id}`}>
                {perfume.category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="current-crumb">{perfume.name}</span>
        </div>

        {/* المكون الرئيسي لتفاصيل العطر */}
        <PerfumeDetails perfume={perfume} />

        {/* قسم العطور المشابهة */}
        {related.length > 0 && (
          <div className="related-perfumes-section">
            <div className="section-header">
              <span className="section-badge">قد يعجبك أيضاً</span>
              <h2 className="section-title">عطور مشابهة ومختارة</h2>
            </div>
            <PerfumeGrid perfumes={related} />
          </div>
        )}
      </div>
    </div>
  );
};

export default PerfumeDetailPage;
