import React, { useState, useEffect } from 'react';
import { FiFilter, FiRotateCcw } from 'react-icons/fi';
import api from '../../api/axios';
import './PerfumeFilters.css';

const PerfumeFilters = ({ filters, onChange, onReset }) => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  useEffect(() => {
    const loadFilterData = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          api.get('/categories'),
          api.get('/brands'),
        ]);
        if (catRes.data.success) setCategories(catRes.data.data);
        if (brandRes.data.success) setBrands(brandRes.data.data);
      } catch (err) {
        console.error('فشل تحميل بيانات الفلاتر:', err);
      }
    };

    loadFilterData();
  }, []);

  const handleCategoryChange = (catId) => {
    const current = filters.category === catId ? '' : catId;
    onChange({ ...filters, category: current, page: 1 });
  };

  const handleBrandChange = (brandId) => {
    const current = filters.brand === brandId ? '' : brandId;
    onChange({ ...filters, brand: current, page: 1 });
  };

  const handlePriceChange = (e) => {
    onChange({ ...filters, maxPrice: e.target.value, page: 1 });
  };

  const handleRatingChange = (rating) => {
    const current = filters.rating === rating ? '' : rating;
    onChange({ ...filters, rating: current, page: 1 });
  };

  return (
    <aside className="filters-sidebar">
      {/* زر الموبايل لفتح الفلاتر */}
      <button
        className="mobile-filters-toggle"
        onClick={() => setIsOpenMobile(!isOpenMobile)}
      >
        <FiFilter />
        <span>تصفية النتائج {Object.values(filters).some(Boolean) && '•'}</span>
      </button>

      <div className={`filters-content ${isOpenMobile ? 'open' : ''}`}>
        <div className="filters-header">
          <h3>
            <FiFilter /> تصفية العطور
          </h3>
          <button className="reset-btn" onClick={onReset} title="إعادة تعيين الفلاتر">
            <FiRotateCcw /> مسح
          </button>
        </div>

        {/* قسم التصنيفات */}
        <div className="filter-group">
          <h4 className="filter-group-title">التصنيف</h4>
          <div className="filter-options">
            {categories.map((cat) => (
              <label
                key={cat._id}
                className={`filter-chip ${filters.category === cat._id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat._id)}
              >
                {cat.name}
              </label>
            ))}
          </div>
        </div>

        {/* قسم الماركات العالمية */}
        <div className="filter-group">
          <h4 className="filter-group-title">الماركة العالمية</h4>
          <div className="filter-options brand-options">
            {brands.map((brand) => (
              <label
                key={brand._id}
                className={`filter-checkbox-item ${filters.brand === brand._id ? 'active' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={filters.brand === brand._id}
                  onChange={() => handleBrandChange(brand._id)}
                />
                <span>{brand.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* نطاق السعر الأقصى */}
        <div className="filter-group">
          <div className="price-title-row">
            <h4 className="filter-group-title">الحد الأقصى للسعر</h4>
            <span className="price-current-val">
              {filters.maxPrice ? `${filters.maxPrice} ر.س` : 'الكل'}
            </span>
          </div>
          <input
            type="range"
            min="300"
            max="2000"
            step="50"
            value={filters.maxPrice || 2000}
            onChange={handlePriceChange}
            className="price-range-slider"
          />
          <div className="price-range-labels">
            <span>300 ر.س</span>
            <span>2000+ ر.س</span>
          </div>
        </div>

        {/* التقييم */}
        <div className="filter-group">
          <h4 className="filter-group-title">التقييم الأدنى</h4>
          <div className="rating-options">
            {[5, 4, 3].map((stars) => (
              <button
                key={stars}
                type="button"
                className={`rating-pill ${filters.rating === stars ? 'active' : ''}`}
                onClick={() => handleRatingChange(stars)}
              >
                ⭐ {stars}+ نجوم
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default PerfumeFilters;
