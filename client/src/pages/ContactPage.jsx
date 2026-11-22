import React, { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import api from '../api/axios';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await api.post('/contact', formData);
      if (res.data.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء إرسال الرسالة');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* هيدر الصفحة */}
      <div className="contact-hero">
        <div className="container">
          <span className="contact-badge">يسعدنا تواصلك دائماً</span>
          <h1 className="contact-title">تواصل مع الجبيري للعطور</h1>
          <p className="contact-subtitle">
            نحن هنا للإجابة على استفساراتك، مساعدتك في اختيار عطرك المفضل، أو تلبية طلباتك الخاصة
          </p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          {/* معلومات التواصل السريعة وواتساب */}
          <div className="contact-info-panel">
            <h2 className="panel-title">قنوات التواصل المباشرة</h2>
            <p className="panel-desc">
              تفضل بالتواصل معنا عبر الوسيلة الأنسب لك، وفريقنا المتخصص في خدمتكم دائماً.
            </p>

            {/* بطاقة واتساب البارزة */}
            <div className="whatsapp-card-highlight">
              <FaWhatsapp className="wa-icon-large" />
              <div className="wa-card-info">
                <h4>طلب سريع ومباشر عبر واتساب</h4>
                <p>تواصل مع خبير العطور عبر واتساب للحصول على استشارة فورية وطلب المنتجات</p>
                <a
                  href="https://wa.me/966500000000?text=مرحباً%20الجبيري%20للعطور،%20أود%20الاستفسار%20عن%20عطوركم"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold wa-order-action"
                >
                  <FaWhatsapp />
                  <span>محادثة واتساب فورية</span>
                </a>
              </div>
            </div>

            <div className="contact-info-list">
              <div className="info-item">
                <div className="info-icon"><FiPhone /></div>
                <div>
                  <h5>رقم الهاتف / الاتصال</h5>
                  <p>+966 50 000 0000</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><FiMail /></div>
                <div>
                  <h5>البريد الإلكتروني</h5>
                  <p>info@aljubairi-perfumes.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><FiMapPin /></div>
                <div>
                  <h5>مقر الإدارة والمستودع</h5>
                  <p>المملكة العربية السعودية، مدينة الرياض</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><FiClock /></div>
                <div>
                  <h5>أوقات خدمة العملاء</h5>
                  <p>يومياً من 9:00 صباحاً وحتى 11:00 مساءً</p>
                </div>
              </div>
            </div>
          </div>

          {/* نموذج إرسال الرسالة */}
          <div className="contact-form-panel">
            <h2 className="panel-title">أرسل لنا رسالة</h2>
            <p className="panel-desc">
              املأ النموذج أدناه وسيقوم فريقنا بالرد عليك خلال أقل من 24 ساعة.
            </p>

            {success && (
              <div className="alert-success">
                <FiCheckCircle />
                <span>تم إرسال رسالتك بنجاح! شكراً لتواصلك مع الجبيري للعطور، سنرد عليك قريباً.</span>
              </div>
            )}

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">الاسم الكامل *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="مثال: أحمد محمد"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">رقم الجوال *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="مثال: 0501234567"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">البريد الإلكتروني *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">موضوع الاستفسار *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="مثال: استفسار عن عطر معين أو طلب خاص"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">نص الرسالة *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="اكتب استفسارك أو تفاصيل العطر الذي تبحث عنه..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" disabled={loading} className="btn-purple submit-form-btn">
                <FiSend />
                <span>{loading ? 'جاري الإرسال...' : 'إرسال الرسالة الآن'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
