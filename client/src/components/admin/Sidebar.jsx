import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  FiHome,
  FiBox,
  FiGrid,
  FiAward,
  FiMail,
  FiPieChart,
  FiExternalLink,
  FiLogOut,
} from 'react-icons/fi';
import { GiPerfumeBottle } from 'react-icons/gi';
import { useAuth } from '../../hooks/useAuth';
import './Sidebar.css';

const Sidebar = () => {
  const { logout, admin } = useAuth();

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-brand">
        <GiPerfumeBottle className="brand-icon" />
        <div>
          <h3>الجبيري للعطور</h3>
          <span>لوحة التحكم</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <FiHome className="link-icon" />
          <span>الرئيسية والإحصائيات</span>
        </NavLink>

        <NavLink
          to="/admin/perfumes"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <FiBox className="link-icon" />
          <span>إدارة العطور</span>
        </NavLink>

        <NavLink
          to="/admin/categories"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <FiGrid className="link-icon" />
          <span>التصنيفات</span>
        </NavLink>

        <NavLink
          to="/admin/brands"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <FiAward className="link-icon" />
          <span>الماركات العالمية</span>
        </NavLink>

        <NavLink
          to="/admin/messages"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <FiMail className="link-icon" />
          <span>رسائل التواصل</span>
        </NavLink>

        <NavLink
          to="/admin/reports"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <FiPieChart className="link-icon" />
          <span>التقارير والمخططات</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <Link to="/" target="_blank" className="site-link">
          <FiExternalLink />
          <span>زيارة المتجر</span>
        </Link>

        <div className="admin-profile-box">
          <div className="admin-avatar">{admin?.username?.charAt(0) || 'A'}</div>
          <div className="admin-info">
            <span className="admin-name">{admin?.username || 'المدير'}</span>
            <span className="admin-role">{admin?.role || 'مسؤول'}</span>
          </div>
          <button onClick={logout} className="logout-btn" title="تسجيل الخروج">
            <FiLogOut />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
