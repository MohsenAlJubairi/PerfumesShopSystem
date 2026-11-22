import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import PerfumeGrid from '../components/perfumes/PerfumeGrid';
import PerfumeFilters from '../components/perfumes/PerfumeFilters';
import { SORT_OPTIONS } from '../utils/constants';
import './CatalogPage.css';

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    search: searchParams.get('search') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rating: searchParams.get('rating') || '',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page') || '1', 10),
  });

  const [perfumes, setPerfumes] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // تحديث الفلاتر عند تغير معلمات الرابط
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category') || '';
    const searchFromUrl = searchParams.get('search') || '';
    if (categoryFromUrl !== filters.category || searchFromUrl !== filters.search) {
      setFilters((prev) => ({
        ...prev,
        category: categoryFromUrl,
        search: searchFromUrl,
        page: 1,
      }));
    }
  }, [searchParams]);

  // جلب العطور من السيرفر
  useEffect(() => {
    const fetchPerfumes = async () => {
      try {
        setLoading(true);
        const params = {
          page: filters.page,
          limit: 9,
          sort: filters.sort,
        };

        if (filters.category) params.category = filters.category;
        if (filters.brand) params.brand = filters.brand;
        if (filters.search) params.search = filters.search;
        if (filters.maxPrice) params.maxPrice = filters.maxPrice;
        if (filters.rating) params.rating = filters.rating;

        const res = await api.get('/perfumes', { params });
        if (res.data.success) {
          setPerfumes(res.data.data);
          setTotal(res.data.total);
          setTotalPages(res.data.totalPages || 1);
        }
      } catch (err) {
        console.error('فشل جلب العطور:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPerfumes();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      category: '',
      brand: '',
      search: '',
      maxPrice: '',
      rating: '',
      sort: 'newest',
      page: 1,
    });
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  return (
    <div className="catalog-page">
      {/* هيدر الكتالوج */}
      <div className="catalog-hero">
        <div className="container">
          <h1 className="catalog-title">كتالوج العطور الفاخرة</h1>
          <p className="catalog-subtitle">
            استكشف تشكيلتنا الواسعة واستمتع بأرقى التوليفات والنفحات العطرية النادرة
          </p>
          {filters.search && (
            <div className="search-active-pill">
              نتائج البحث عن: "<strong>{filters.search}</strong>"
              <button
                onClick={() => {
                  setFilters((prev) => ({ ...prev, search: '' }));
                  setSearchParams({});
                }}
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="container catalog-layout">
        {/* الشريط الجانبي للفلاتر */}
        <PerfumeFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        {/* محتوى المنتجات والترتيب */}
        <main className="catalog-main">
          <div className="catalog-toolbar">
            <div className="results-count">
              إجمالي العطور: <strong>{total}</strong> عطر
            </div>

            <div className="sort-box">
              <label htmlFor="sortSelect">ترتيب حسب:</label>
              <select
                id="sortSelect"
                value={filters.sort}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sort: e.target.value, page: 1 }))
                }
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <PerfumeGrid perfumes={perfumes} loading={loading} />

          {/* ترقيم الصفحات */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={filters.page === 1}
                onClick={() => handlePageChange(filters.page - 1)}
                className="page-btn"
              >
                السابق
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={`page-btn ${filters.page === p ? 'active' : ''}`}
                  onClick={() => handlePageChange(p)}
                >
                  {p}
                </button>
              ))}

              <button
                disabled={filters.page === totalPages}
                onClick={() => handlePageChange(filters.page + 1)}
                className="page-btn"
              >
                التالي
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CatalogPage;
