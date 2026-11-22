import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiEye } from 'react-icons/fi';
import api from '../../api/axios';
import Loader from '../common/Loader';
import { formatPrice } from '../../utils/helpers';
import './PerfumeTable.css';

const PerfumeTable = () => {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const navigate = useNavigate();

  const fetchPerfumes = async () => {
    try {
      setLoading(true);
      const res = await api.get('/perfumes', {
        params: { search, page, limit: 10 },
      });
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

  useEffect(() => {
    fetchPerfumes();
  }, [page, search]);

  const handleDelete = async (id, name) => {
    if (window.confirm(`هل أنت متأكد من حذف العطر "${name}"؟`)) {
      try {
        await api.delete(`/perfumes/${id}`);
        fetchPerfumes();
      } catch (err) {
        alert(err.response?.data?.message || 'فشل حذف العطر');
      }
    }
  };

  return (
    <div className="perfume-management-card">
      <div className="table-top-actions">
        <div className="search-input-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="بحث عن عطر بالاسم..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <Link to="/admin/perfumes/new" className="btn-gold">
          <FiPlus />
          <span>إضافة عطر جديد</span>
        </Link>
      </div>

      {loading ? (
        <Loader text="جاري تحميل جدول العطور..." />
      ) : perfumes.length === 0 ? (
        <div className="empty-table-msg">
          <p>لا توجد عطور مضافة حالياً.</p>
        </div>
      ) : (
        <>
          <div className="admin-table-responsive">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>الصورة</th>
                  <th>اسم العطر</th>
                  <th>الماركة</th>
                  <th>التصنيف</th>
                  <th>السعر الأساسي</th>
                  <th>التقييم</th>
                  <th>مميز</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {perfumes.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <img
                        src={
                          p.images && p.images[0]
                            ? p.images[0]
                            : 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=100&q=80'
                        }
                        alt={p.name}
                        className="table-perfume-thumb"
                      />
                    </td>
                    <td>
                      <strong>{p.name}</strong>
                    </td>
                    <td>{p.brand?.name || '-'}</td>
                    <td>
                      <span className="badge-purple">{p.category?.name || '-'}</span>
                    </td>
                    <td className="table-price">{formatPrice(p.price)}</td>
                    <td>⭐ {p.rating || 5}</td>
                    <td>
                      {p.isFeatured ? (
                        <span className="badge-gold">نعم ✨</span>
                      ) : (
                        <span className="badge-no">-</span>
                      )}
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link
                          to={`/perfume/${p.slug}`}
                          target="_blank"
                          className="action-icon-btn view"
                          title="معاينة في المتجر"
                        >
                          <FiEye />
                        </Link>
                        <Link
                          to={`/admin/perfumes/edit/${p._id}`}
                          className="action-icon-btn edit"
                          title="تعديل العطر"
                        >
                          <FiEdit2 />
                        </Link>
                        <button
                          onClick={() => handleDelete(p._id, p.name)}
                          className="action-icon-btn delete"
                          title="حذف العطر"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="admin-pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="page-btn"
              >
                السابق
              </button>
              <span>
                صفحة {page} من {totalPages} (إجمالي: {total} عطر)
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="page-btn"
              >
                التالي
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PerfumeTable;
