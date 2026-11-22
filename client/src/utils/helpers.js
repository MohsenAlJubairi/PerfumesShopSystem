/* دوال مساعدة - الجبيري للعطور */

export const formatPrice = (price) => {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR'
  }).format(price);
};

export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  // إذا كانت الصورة رابط خارجي كامل (مثل صور Cloudinary أو Unsplash)
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // في حال كانت الصورة مسار محلي على الخادم
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const serverBase = apiBase.endsWith('/api') ? apiBase.slice(0, -4) : apiBase;
  const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  
  return `${serverBase}${cleanPath.startsWith('/uploads') ? cleanPath : `/uploads${cleanPath}`}`;
};
