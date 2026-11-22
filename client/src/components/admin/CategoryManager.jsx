import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import api from '../../api/axios';
import Loader from '../common/Loader';
import './CategoryManager.css';

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    description: '',
    image: '',
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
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

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setForm({
      name: cat.name,
      description: cat.description || '',
      image: cat.image || '',
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({ name: '', description: '', image: '' });
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`هل أنت متأكد من حذف تصنيف "${name}"؟`)) {
      try {
        await api.delete(`/categories/${id}`);
        fetchCategories();
      } catch (err) {
        alert(err.response?.data?.message || 'فشل حذف التصنيف');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, form);
      } else {
        await api.post('/categories', form);
      }
      handleCancel();
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'حدث خطأ أثناء الحفظ');
    }
  };

  return (
    <div className="category-manager-container">
      <div className="cm-header">
        <h2>إدارة تصنيفات العطور</h2>
        <p>إضافة وتعديل التصنيفات وتخصيص صورها وأوصافها</p>
      </div>

      <div className="cm-grid">
        {/* نموذج الإضافة أو التعديل */}
        <div className="cm-form-card">
          <h3>{editingId ? 'تعديل التصنيف' : 'إضافة تصنيف جديد'}</h3>
          <form onSubmit={handleSubmit} className="cm-form">
            <div className="form-group">
              <label>اسم التصنيف *</label>
              <input
                type="text"
                required
                placeholder="مثال: عطور رجالية"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>رابط الصورة</label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>الوصف</label>
              <textarea
                rows="3"
                placeholder="وصف مختصر لمجموعة هذا التصنيف..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              ></textarea>
            </div>

            <div className="cm-btn-row">
              <button type="submit" className="btn-gold">
                <FiSave />
                <span>{editingId ? 'تحديث التصنيف' : 'إضافة التصنيف'}</span>
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className="btn-cancel">
                  <FiX /> إلغاء
                </button>
              )}
            </div>
          </form>
        </div>

        {/* قائمة التصنيفات الحالية */}
        <div className="cm-list-card">
          <h3>التصنيفات المسجلة ({categories.length})</h3>

          {loading ? (
            <Loader text="جاري تحميل التصنيفات..." />
          ) : (
            <div className="cm-items-list">
              {categories.map((cat) => (
                <div key={cat._id} className="cm-item">
                  <div className="cm-item-img">
                    <img
                      src={
                        cat.image ||
                        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=150&q=80'
                      }
                      alt={cat.name}
                    />
                  </div>
                  <div className="cm-item-details">
                    <h4>{cat.name}</h4>
                    <p>{cat.description || 'لا يوجد وصف'}</p>
                  </div>
                  <div className="cm-item-actions">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="action-icon-btn edit"
                      title="تعديل"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id, cat.name)}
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

export default CategoryManager;
