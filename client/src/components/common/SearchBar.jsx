import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import api from '../../api/axios';
import { formatPrice } from '../../utils/helpers';
import './SearchBar.css';

const SearchBar = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const res = await api.get('/perfumes', {
          params: { search: query, limit: 5 },
        });
        if (res.data.success) {
          setResults(res.data.data);
        }
      } catch (err) {
        console.error('فشل البحث:', err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      navigate(`/catalog?search=${encodeURIComponent(query)}`);
    }
  };

  const handleSelectPerfume = (slug) => {
    onClose();
    navigate(`/perfume/${slug}`);
  };

  if (!isOpen) return null;

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <button className="search-close-btn" onClick={onClose}>
          <FiX />
        </button>

        <form onSubmit={handleSubmit} className="search-form">
          <FiSearch className="search-input-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="ابحث بالاسم، الماركة، أو المكونات العطرية..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
            >
              <FiX />
            </button>
          )}
        </form>

        {loading && <div className="search-loading">جاري البحث عن العطور...</div>}

        {results.length > 0 && (
          <div className="search-results">
            <p className="results-title">أبرز النتائج:</p>
            {results.map((perfume) => (
              <div
                key={perfume._id}
                className="search-result-item"
                onClick={() => handleSelectPerfume(perfume.slug)}
              >
                <div className="result-img">
                  {perfume.images && perfume.images[0] ? (
                    <img src={perfume.images[0]} alt={perfume.name} />
                  ) : (
                    <div className="img-placeholder">🌸</div>
                  )}
                </div>
                <div className="result-info">
                  <h4 className="result-name">{perfume.name}</h4>
                  <span className="result-brand">{perfume.brand?.name}</span>
                </div>
                <div className="result-price">{formatPrice(perfume.price)}</div>
              </div>
            ))}
            <button className="btn-gold view-all-btn" onClick={handleSubmit}>
              عرض جميع النتائج ({results.length})
            </button>
          </div>
        )}

        {query && !loading && results.length === 0 && (
          <div className="search-no-results">
            لم نجد عطور تطابق "<strong>{query}</strong>". جرب البحث باسم ماركة مثل "شانيل" أو "ديور".
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
