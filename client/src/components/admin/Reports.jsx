import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../common/Loader';
import { formatPrice } from '../../utils/helpers';
import './Reports.css';

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await api.get('/perfumes/stats');
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (err) {
        console.error('فشل جلب التقارير:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <Loader text="جاري تجهيز التقارير والإحصائيات..." />;
  }

  if (!stats) return null;

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h2>التقارير والإحصائيات التحليلية</h2>
        <p>تحليل توزيع العطور والماركات ومتوسطات الأسعار في الكتالوج</p>
      </div>

      {/* بطاقات المؤشرات العامة */}
      <div className="summary-cards-row">
        <div className="rep-card">
          <span className="rep-card-title">إجمالي العطور</span>
          <h3 className="rep-card-val">{stats.totalPerfumes}</h3>
          <span className="rep-card-sub">عطر مسجل بالنظام</span>
        </div>

        <div className="rep-card">
          <span className="rep-card-title">العطور المميزة</span>
          <h3 className="rep-card-val gold-val">{stats.featuredPerfumes}</h3>
          <span className="rep-card-sub">معروضة بالصفحة الرئيسية</span>
        </div>

        <div className="rep-card">
          <span className="rep-card-title">العطور النشطة</span>
          <h3 className="rep-card-val purple-val">{stats.activePerfumes}</h3>
          <span className="rep-card-sub">متاحة حالياً للزوار</span>
        </div>
      </div>

      <div className="charts-grid">
        {/* توزيع العطور حسب التصنيف */}
        <div className="chart-panel">
          <h3>توزيع العطور حسب التصنيف</h3>
          <p className="chart-sub">نسبة وعدد العطور ومتوسط السعر لكل تصنيف</p>

          <div className="bars-list">
            {stats.byCategory?.map((item) => {
              const percent = Math.round(
                (item.count / (stats.totalPerfumes || 1)) * 100
              );
              return (
                <div key={item._id} className="bar-item">
                  <div className="bar-labels">
                    <strong>{item.name}</strong>
                    <span>
                      {item.count} عطور ({percent}%) • متوسط السعر: {formatPrice(item.avgPrice)}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill purple-fill"
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* توزيع العطور حسب الماركة */}
        <div className="chart-panel">
          <h3>توزيع العطور حسب الماركة العالمية</h3>
          <p className="chart-sub">حجم التشكيلة المتوفرة من كل علامة تجارية</p>

          <div className="bars-list">
            {stats.byBrand?.map((brand) => {
              const percent = Math.round(
                (brand.count / (stats.totalPerfumes || 1)) * 100
              );
              return (
                <div key={brand._id} className="bar-item">
                  <div className="bar-labels">
                    <strong>{brand.name}</strong>
                    <span>
                      {brand.count} عطور • متوسط: {formatPrice(brand.avgPrice)}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill gold-fill"
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
