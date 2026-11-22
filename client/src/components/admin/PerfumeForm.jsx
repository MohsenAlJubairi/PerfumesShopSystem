import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FiSave, FiArrowRight, FiPlus, FiTrash2, FiUploadCloud } from 'react-icons/fi';
import api from '../../api/axios';
import Loader from '../common/Loader';
import './PerfumeForm.css';

const PerfumeForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: '',
    price: '',
    description: '',
    rating: 4.8,
    isFeatured: false,
    isActive: true,
    sizes: [
      { size: 50, price: '' },
      { size: 100, price: '' },
    ],
    images: [''],
  });

  const [imageUploadLoading, setImageUploadLoading] = useState(false);

  useEffect(() => {
    const loadDependencies = async () => {
      try {
        const [catsRes, brandsRes] = await Promise.all([
          api.get('/categories'),
          api.get('/brands'),
        ]);
        if (catsRes.data.success) setCategories(catsRes.data.data);
        if (brandsRes.data.success) setBrands(brandsRes.data.data);

        if (isEdit) {
          // جلب بيانات العطر المراد تعديله
          // نستخدم مسار جلب كل العطور أو مسار البحث
          const perfumeRes = await api.get('/perfumes', { params: { limit: 100 } });
          const target = perfumeRes.data.data.find((p) => p._id === id);
          if (target) {
            setFormData({
              name: target.name,
              brand: target.brand?._id || target.brand || '',
              category: target.category?._id || target.category || '',
              price: target.price,
              description: target.description,
              rating: target.rating || 4.8,
              isFeatured: target.isFeatured || false,
              isActive: target.isActive !== undefined ? target.isActive : true,
              sizes: target.sizes?.length ? target.sizes : [{ size: 50, price: '' }],
              images: target.images?.length ? target.images : [''],
            });
          }
        }
      } catch (err) {
        console.error('فشل تحميل بيانات النموذج:', err);
      } finally {
        setFetching(false);
      }
    };

    loadDependencies();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // معالجة الأحجام
  const handleSizeChange = (index, field, value) => {
    const newSizes = [...formData.sizes];
    newSizes[index][field] = Number(value);
    setFormData({ ...formData, sizes: newSizes });
  };

  const addSizeRow = () => {
    setFormData({
      ...formData,
      sizes: [...formData.sizes, { size: 100, price: '' }],
    });
  };

  const removeSizeRow = (index) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.filter((_, idx) => idx !== index),
    });
  };

  // معالجة روابط الصور
  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...formData.images, ''] });
  };

  const removeImageField = (index) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, idx) => idx !== index),
    });
  };

  // رفع ملف صورة محلي إلى الخادم
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      setImageUploadLoading(true);
      const res = await api.post('/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.success) {
        // إذا كان رابط الصورة كامل (Cloudinary مثلاً) استخدمه مباشرة
        const fileUrl = res.data.url.startsWith('http')
          ? res.data.url
          : `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '')}${res.data.url}`;
        setFormData((prev) => ({
          ...prev,
          images: [fileUrl, ...prev.images.filter(Boolean)],
        }));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'فشل رفع الصورة');
    } finally {
      setImageUploadLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        rating: Number(formData.rating),
        images: formData.images.filter(Boolean),
        sizes: formData.sizes.filter((s) => s.size && s.price),
      };

      if (isEdit) {
        await api.put(`/perfumes/${id}`, payload);
      } else {
        await api.post('/perfumes', payload);
      }

      navigate('/admin/perfumes');
    } catch (err) {
      alert(err.response?.data?.message || 'حدث خطأ أثناء حفظ العطر');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <Loader text="جاري جلب تفاصيل العطر..." />;
  }

  return (
    <div className="perfume-form-container">
      <div className="form-page-header">
        <Link to="/admin/perfumes" className="back-link">
          <FiArrowRight />
          <span>العودة لقائمة العطور</span>
        </Link>
        <h2>{isEdit ? 'تعديل بيانات العطر' : 'إضافة عطر جديد للكتالوج'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="perfume-admin-form">
        <div className="form-main-card">
          <h3 className="card-subheading">المعلومات الأساسية</h3>

          <div className="form-group">
            <label htmlFor="name">اسم العطر *</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="مثال: سوفاج ديور (Sauvage Dior)"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="brand">الماركة العالمية *</label>
              <select
                id="brand"
                name="brand"
                required
                value={formData.brand}
                onChange={handleChange}
              >
                <option value="">اختر الماركة</option>
                {brands.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="category">التصنيف *</label>
              <select
                id="category"
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">اختر التصنيف</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">السعر الأساسي (ر.س) *</label>
              <input
                type="number"
                id="price"
                name="price"
                required
                min="0"
                placeholder="مثال: 550"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="rating">التقييم الافتراضي (1 - 5)</label>
              <input
                type="number"
                id="rating"
                name="rating"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">وصف ومكونات العطر *</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              required
              placeholder="اكتب وصفاً جذاباً للعطر، مكونات القمة والقلب والقاعدة..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="checkboxes-row">
            <label className="custom-checkbox">
              <input
                type="checkbox"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={handleChange}
              />
              <span>عرض في قسم "العطور المميزة" بالصفحة الرئيسية</span>
            </label>

            <label className="custom-checkbox">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />
              <span>العطر نشط ومتاح للعرض</span>
            </label>
          </div>
        </div>

        {/* الأحجام والأسعار المتعددة */}
        <div className="form-main-card">
          <div className="sizes-header-row">
            <h3 className="card-subheading">الأحجام والأسعار المتاحة</h3>
            <button type="button" onClick={addSizeRow} className="btn-outline-gold sm-btn">
              <FiPlus /> إضافة حجم
            </button>
          </div>

          <div className="sizes-inputs-list">
            {formData.sizes.map((s, idx) => (
              <div key={idx} className="size-row-group">
                <div className="form-group">
                  <label>الحجم (مل)</label>
                  <input
                    type="number"
                    placeholder="مثال: 100"
                    value={s.size}
                    onChange={(e) => handleSizeChange(idx, 'size', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>السعر لهذا الحجم (ر.س)</label>
                  <input
                    type="number"
                    placeholder="مثال: 600"
                    value={s.price}
                    onChange={(e) => handleSizeChange(idx, 'price', e.target.value)}
                  />
                </div>
                {formData.sizes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSizeRow(idx)}
                    className="delete-row-btn"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* الصور */}
        <div className="form-main-card">
          <div className="sizes-header-row">
            <h3 className="card-subheading">صور العطر</h3>
            <div className="image-action-btns">
              <label className="upload-file-label btn-outline-gold sm-btn">
                <FiUploadCloud />
                <span>{imageUploadLoading ? 'جاري الرفع...' : 'رفع صورة من جهازك'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>
              <button type="button" onClick={addImageField} className="btn-outline-gold sm-btn">
                <FiPlus /> إضافة رابط صورة
              </button>
            </div>
          </div>

          <div className="images-inputs-list">
            {formData.images.map((img, idx) => (
              <div key={idx} className="image-input-item">
                <input
                  type="text"
                  placeholder="https://example.com/perfume.jpg"
                  value={img}
                  onChange={(e) => handleImageChange(idx, e.target.value)}
                />
                {img && (
                  <img src={img} alt="معاينة" className="img-mini-preview" />
                )}
                {formData.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageField(idx)}
                    className="delete-row-btn"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="form-submit-bar">
          <button type="submit" disabled={loading} className="btn-gold save-btn">
            <FiSave />
            <span>{loading ? 'جاري الحفظ...' : isEdit ? 'تحديث العطر' : 'حفظ ونشر العطر'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default PerfumeForm;
