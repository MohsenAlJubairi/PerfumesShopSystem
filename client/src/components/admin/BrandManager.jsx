import React, { useState, useEffect } from 'react';
import { FiEdit2, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import api from '../../api/axios';
import Loader from '../common/Loader';
import './BrandManager.css';

const BrandManager = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    logo: '',
    description: '',
  });

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const res = await api.get('/brands');
      if (res.data.success) {
        setBrands(res.data.data);
      }
    } catch (err) {
      console.error('فشل جلب الماركات:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleEdit = (brand) => {
    setEditingId(brand._id);
    setForm({
      name: brand.name,
      logo: brand.logo || '',
      description: brand.description || '',
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({ name: '', logo: '', description: '' });
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`هل أنت متأكد من حذف ماركة "${name}"؟`)) {
      try {
        await api.delete(`/brands/${id}`);
        fetchBrands();
      } catch (err) {
        alert(err.response?.data?.message || 'فشل حذف الماركة');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/brands/${editingId}`, form);
      } else {
        await api.post('/brands', form);
      }
      handleCancel();
      fetchBrands();
    } catch (err) {
      alert(err.response?.data?.message || 'حدث خطأ أثناء الحفظ');
    }
  };

  return (
    <div className="brand-manager-container">
      <div className="bm-header">
        <h2>إدارة الماركات العالمية</h2>
        <p>إضافة وتعديل دور العطور والماركات المسجلة في المتجر</p>
      </div>

      <div className="bm-grid">
        {/* نموذج الإضافة أو التعديل */}
        <div className="bm-form-card">
          <h3>{editingId ? 'تعديل بيانات الماركة' : 'إضافة ماركة جديدة'}</h3>
          <form onSubmit={handleSubmit} className="bm-form">
            <div className="form-group">
              <label>اسم الماركة *</label>
              <input
                type="text"
                required
                placeholder="مثال: شانيل (Chanel)"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>شعار / صورة الماركة</label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={form.logo}
                onChange={(e) => setForm({ ...form, logo: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>نبذة عن الماركة</label>
              <textarea
                rows="3"
                placeholder="نبذة عن تاريخ الماركة وتميزها..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              ></textarea>
            </div>

            <div className="bm-btn-row">
              <button type="submit" className="btn-gold">
                <FiSave />
                <span>{editingId ? 'تحديث الماركة' : 'إضافة الماركة'}</span>
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className="btn-cancel">
                  <FiX /> إلغاء
                </button>
              )}
            </div>
          </form>
        </div>

        {/* قائمة الماركات الحالية */}
        <div className="bm-list-card">
          <h3>الماركات المسجلة ({brands.length})</h3>

          {loading ? (
            <Loader text="جاري تحميل الماركات..." />
          ) : (
            <div className="bm-items-list">
              {brands.map((b) => (
                <div key={b._id} className="bm-item">
                  <div className="bm-item-logo">
                    <img
                      src={
                        b.logo ||
                        'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=150&q=80'
                      }
                      alt={b.name}
                    />
                  </div>
                  <div className="bm-item-details">
                    <h4>{b.name}</h4>
                    <p>{b.description || 'لا توجد نبذة'}</p>
                  </div>
                  <div className="bm-item-actions">
                    <button
                      onClick={() => handleEdit(b)}
                      className="action-icon-btn edit"
                      title="تعديل"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDelete(b._id, b.name)}
                      className="action-icon-btn delete"
                      title="حذف"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandManager;
