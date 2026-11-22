import React, { useState, useEffect } from 'react';
import { FiMail, FiPhone, FiCheck, FiTrash2, FiClock } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import api from '../../api/axios';
import Loader from '../common/Loader';
import './MessagesPanel.css';

const MessagesPanel = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); // all, unread

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await api.get('/contact?limit=50');
      if (res.data.success) {
        setMessages(res.data.data);
      }
    } catch (err) {
      console.error('فشل جلب الرسائل:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/contact/${id}/read`);
      fetchMessages();
    } catch (err) {
      alert('فشل تحديث حالة الرسالة');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
      try {
        await api.delete(`/contact/${id}`);
        fetchMessages();
      } catch (err) {
        alert('فشل حذف الرسالة');
      }
    }
  };

  const filtered =
    activeTab === 'unread' ? messages.filter((m) => !m.isRead) : messages;

  return (
    <div className="messages-panel-container">
      <div className="mp-header">
        <div>
          <h2>رسائل واستفسارات العملاء</h2>
          <p>متابعة رسائل نموذج التواصل والرد السريع على العملاء</p>
        </div>

        <div className="mp-tabs">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            جميع الرسائل ({messages.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'unread' ? 'active' : ''}`}
            onClick={() => setActiveTab('unread')}
          >
            غير مقروءة ({messages.filter((m) => !m.isRead).length})
          </button>
        </div>
      </div>

      {loading ? (
        <Loader text="جاري جلب الرسائل..." />
      ) : filtered.length === 0 ? (
        <div className="empty-messages-box">
          <FiMail className="empty-icon" />
          <p>لا توجد رسائل في هذا القسم حالياً.</p>
        </div>
      ) : (
        <div className="messages-grid">
          {filtered.map((msg) => (
            <div
              key={msg._id}
              className={`message-card ${!msg.isRead ? 'unread' : ''}`}
            >
              <div className="msg-card-top">
                <div className="sender-meta">
                  <h4 className="sender-name">{msg.name}</h4>
                  <div className="sender-contacts">
                    <span>
                      <FiPhone /> {msg.phone}
                    </span>
                    <span>
                      <FiMail /> {msg.email}
                    </span>
                  </div>
                </div>

                <div className="msg-status-time">
                  <span className="msg-time">
                    <FiClock />{' '}
                    {new Date(msg.createdAt).toLocaleDateString('ar-SA', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {!msg.isRead ? (
                    <span className="badge-unread">جديدة</span>
                  ) : (
                    <span className="badge-read">تمت القراءة</span>
                  )}
                </div>
              </div>

              <div className="msg-card-body">
                <h5 className="msg-subject-line">{msg.subject}</h5>
                <p className="msg-full-text">{msg.message}</p>
              </div>

              <div className="msg-card-footer">
                <div className="quick-reply-actions">
                  <a
                    href={`https://wa.me/${msg.phone.replace(/[^0-9]/g, '')}?text=مرحباً%20${encodeURIComponent(
                      msg.name
                    )}،%20معك%20إدارة%20الجبيري%20للعطور%20بخصوص%20استفسارك:`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="reply-wa-btn"
                  >
                    <FaWhatsapp />
                    <span>رد عبر واتساب</span>
                  </a>

                  <a
                    href={`mailto:${msg.email}?subject=رد على استفسارك: ${encodeURIComponent(
                      msg.subject
                    )}`}
                    className="reply-mail-btn"
                  >
                    <FiMail />
                    <span>رد بالبريد</span>
                  </a>
                </div>

                <div className="msg-manage-actions">
                  {!msg.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(msg._id)}
                      className="mark-read-btn"
                      title="تحديد كمقروءة"
                    >
                      <FiCheck /> قراءة
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="delete-msg-btn"
                    title="حذف الرسالة"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesPanel;
