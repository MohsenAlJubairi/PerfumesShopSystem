import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { GiPerfumeBottle } from 'react-icons/gi';
import { FiLock, FiUser } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import './LoginPage.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username.trim(), password);
      navigate('/admin');
    } catch (err) {
      if (!err.response) {
        setError(
          'تعذر الاتصال بالخادم. تأكد من تشغيل السيرفر أو انتظر 30-60 ثانية إذا كانت الاستضافة في وضع السكون ثم أعد المحاولة.'
        );
      } else {
        setError(
          err.response?.data?.message || 'اسم المستخدم أو كلمة المرور غير صحيحة'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-icon">
            <GiPerfumeBottle />
          </div>
          <h2>لوحة تحكم الجبيري للعطور</h2>
          <p>تسجيل الدخول لإدارة المنتجات والطلبات والرسائل</p>
        </div>

        {error && <div className="login-error-alert">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">اسم المستخدم</label>
            <div className="input-with-icon">
              <FiUser className="input-icon" />
              <input
                type="text"
                id="username"
                required
                placeholder="أدخل اسم المستخدم (admin)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">كلمة المرور</label>
            <div className="input-with-icon">
              <FiLock className="input-icon" />
              <input
                type="password"
                id="password"
                required
                placeholder="أدخل كلمة المرور (admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold login-submit-btn"
          >
            {loading ? 'جاري التحقق...' : 'تسجيل الدخول'}
          </button>
        </form>

        <div className="login-hint">
          <p>بيانات الدخول الافتراضية:</p>
          <code>المستخدم: admin | كلمة المرور: admin123</code>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
