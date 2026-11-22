import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export const usePerfumes = (initialParams = {}) => {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    count: 0,
  });

  const fetchPerfumes = useCallback(async (params = initialParams) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/perfumes', { params });
      if (res.data.success) {
        setPerfumes(res.data.data);
        setPagination({
          page: res.data.page,
          totalPages: res.data.totalPages,
          total: res.data.total,
          count: res.data.count,
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء تحميل العطور');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPerfumes();
  }, [fetchPerfumes]);

  return { perfumes, loading, error, pagination, refetch: fetchPerfumes };
};
