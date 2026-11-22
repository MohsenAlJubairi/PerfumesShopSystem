import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import SearchBar from './components/common/SearchBar';

// الصفحات العامة
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import PerfumeDetailPage from './pages/PerfumeDetailPage';
import CategoriesPage from './pages/CategoriesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

// صفحات الإدارة
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPerfumes from './pages/admin/AdminPerfumes';
import PerfumeForm from './components/admin/PerfumeForm';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBrands from './pages/admin/AdminBrands';
import AdminMessages from './pages/admin/AdminMessages';
import AdminReports from './pages/admin/AdminReports';

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  // فحص ما إذا كان المسار تابعاً للوحة التحكم
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app-container">
      {/* عرض الهيدر فقط في الصفحات العامة */}
      {!isAdminRoute && (
        <Navbar onOpenSearch={() => setIsSearchOpen(true)} />
      )}

      {/* نافذة البحث المنبثقة */}
      <SearchBar
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <Routes>
        {/* المسارات العامة */}
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/perfume/:slug" element={<PerfumeDetailPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* مسارات لوحة التحكم المحمية */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="perfumes" element={<AdminPerfumes />} />
          <Route path="perfumes/new" element={<PerfumeForm />} />
          <Route path="perfumes/edit/:id" element={<PerfumeForm />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="brands" element={<AdminBrands />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>
      </Routes>

      {/* عرض الفوتر فقط في الصفحات العامة */}
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
