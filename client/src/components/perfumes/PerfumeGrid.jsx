import React from 'react';
import PerfumeCard from './PerfumeCard';
import Loader from '../common/Loader';
import './PerfumeGrid.css';

const PerfumeGrid = ({ perfumes = [], loading = false }) => {
  if (loading) {
    return <Loader text="جاري جلب أحدث تشكيلة من العطور الفاخرة..." />;
  }

  if (!perfumes || perfumes.length === 0) {
    return (
      <div className="perfume-empty-state">
        <div className="empty-icon">🌸</div>
        <h3>لم يتم العثور على أي عطور تطابق بحثك</h3>
        <p>يرجى تجربة تعديل الفلاتر أو البحث بكلمات أخرى.</p>
      </div>
    );
  }

  return (
    <div className="perfume-grid">
      {perfumes.map((perfume) => (
        <PerfumeCard key={perfume._id || perfume.slug} perfume={perfume} />
      ))}
    </div>
  );
};

export default PerfumeGrid;
