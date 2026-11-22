import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBox, FiGrid, FiAward, FiMail, FiPlus, FiArrowLeft, FiClock } from 'react-icons/fi';
import api from '../../api/axios';
import Loader from '../common/Loader';
import { formatPrice } from '../../utils/helpers';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    perfumesCount: 0,
    categoriesCount: 0,
    brandsCount: 0,
    unreadMessages: 0,
  });

  const [recentPerfumes, setRecentPerfumes] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [perfumesRes, catsRes, brandsRes, msgRes] = await Promise.all([
          api.get('/perfumes?limit=5'),
          api.get('/categories'),
          api.get('/brands'),
          api.get('/contact?limit=5'),
        ]);

        const unreadCountRes = await api.get('/contact/unread-count');

        setStats({
          perfumesCount: perfumesRes.data.total || 0,
          categoriesCount: catsRes.data.count || catsRes.data.data?.length || 0,
          brandsCount: brandsRes.data.count || brandsRes.data.data?.length || 0,
          unreadMessages: unreadCountRes.data.count || 0,
        });

        if (perfumesRes.data.success) {
          setRecentPerfumes(perfumesRes.data.data);
        }
        if (msgRes.data.success) {
          setRecentMessages(msgRes.data.data);
        }
      } catch (err) {
        console.error('فشل جلب بيانات الداشبورد:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Loader text="جاري تحميل إحصائيات النظام..." />;
  }

  return (
    <div className="dashboard-content">
      {/* الترحيب والإجراء السريع */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">مرحباً بك في لوحة تحكم الجبيري للعطور 👋</h1>
          <p className="dash-subtitle">نظرة عامة على أداء المتجر والعطور والرسائل الواردة</p>
        </div>
        <Link to="/admin/perfumes/new" className="btn-gold dash-add-btn">
          <FiPlus />
          <span>إضافة عطر جديد</span>
        </Link>
      </div>

      {/* بطاقات الإحصائيات الأربع */}
      <div className="stat-cards-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper purple">
            <FiBox />
          </div>
          <div className="stat-details">
            <span className="stat-label">إجمالي العطور</span>
            <h3 className="stat-number">{stats.perfumesCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper gold">
            <FiGrid />
          </div>
          <div className="stat-details">
            <span className="stat-label">التصنيفات المفعلة</span>
            <h3 className="stat-number">{stats.categoriesCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
            <FiAward />
          </div>
          <div className="stat-details">
            <span className="stat-label">الماركات العالمية</span>
            <h3 className="stat-number">{stats.brandsCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper red">
            <FiMail />
          </div>
          <div className="stat-details">
            <span className="stat-label">رسائل جديدة غير مقروءة</span>
            <h3 className="stat-number">{stats.unreadMessages}</h3>
          </div>
        </div>
      </div>

      {/* جداول البيانات الحديثة */}
      <div className="dash-sections-grid">
        {/* أحدث العطور المضافة */}
        <div className="dash-table-card">
          <div className="table-card-header">
            <h3>أحدث العطور المضافة</h3>
            <Link to="/admin/perfumes" className="view-more-link">
              <span>عرض الكل</span>
              <FiArrowLeft />
            </Link>
          </div>

          <div className="dash-table-wrapper">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>العطر</th>
                  <th>الماركة</th>
                  <th>التصنيف</th>
                  <th>السعر</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {recentPerfumes.map((p) => (
                  <tr key={p._id}>
                    <td className="perfume-cell">
                      <img
                        src={
                          p.images && p.images[0]
                            ? p.images[0]
                            : 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=100&q=80'
                        }
                        alt={p.name}
                        className="cell-thumbnail"
                      />
                      <strong>{p.name}</strong>
                    </td>
                    <td>{p.brand?.name || '-'}</td>
                    <td>
                      <span className="badge-purple">
                        {p.category?.name || '-'}
                      </span>
                    </td>
                    <td className="price-bold">{formatPrice(p.price)}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          p.isActive ? 'active' : 'inactive'
                        }`}
                      >
                        {p.isActive ? 'نشط' : 'معطل'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* أحدث رسائل الاستفسار */}
        <div className="dash-messages-card">
          <div className="table-card-header">
            <h3>أحدث رسائل التواصل</h3>
            <Link to="/admin/messages" className="view-more-link">
              <span>عرض الكل</span>
              <FiArrowLeft />
            </Link>
          </div>

          <div className="dash-messages-list">
            {recentMessages.length === 0 ? (
              <p className="no-msgs">لا توجد رسائل جديدة</p>
            ) : (
              recentMessages.map((m) => (
                <div
                  key={m._id}
                  className={`msg-item ${!m.isRead ? 'unread' : ''}`}
                >
                  <div className="msg-header">
                    <strong className="msg-sender">{m.name}</strong>
                    <span className="msg-date">
                      <FiClock />{' '}
                      {new Date(m.createdAt).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                  <h5 className="msg-subject">{m.subject}</h5>
                  <p className="msg-snippet">{m.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
