/* ثوابت التطبيق - الجبيري للعطور */

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const UPLOADS_URL =
  import.meta.env.VITE_UPLOADS_URL ||
  (API_URL.endsWith('/api') ? API_URL.slice(0, -4) : API_URL) + '/uploads';

export const CATEGORIES = [
  { value: 'رجالي', label: 'رجالي' },
  { value: 'نسائي', label: 'نسائي' },
  { value: 'يونيسكس', label: 'يونيسكس' }
];

export const SIZES = ['30ml', '50ml', '75ml', '100ml', '150ml', '200ml'];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'الأحدث' },
  { value: 'price_asc', label: 'السعر: من الأقل للأعلى' },
  { value: 'price_desc', label: 'السعر: من الأعلى للأقل' },
  { value: 'rating', label: 'التقييم' },
  { value: 'name_asc', label: 'الاسم: أ-ي' }
];
