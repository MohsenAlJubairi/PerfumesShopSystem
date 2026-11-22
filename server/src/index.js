import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import env from './config/env.js';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';

// استيراد المسارات
import perfumeRoutes from './routes/perfumeRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import brandRoutes from './routes/brandRoutes.js';
import authRoutes from './routes/authRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// إعداد CORS (يدعم الدومينات المخصصة أو كل النطاقات)
app.use(
  cors({
    origin: '*',
    credentials: true,
  })
);

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// خدمة مجلد الصور المرفوعة كملفات ثابتة
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// مسار الترحيب العام عند فتح رابط السيرفر مباشرة
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Al-Jubairi Perfumes API',
    status: 'online',
    message: 'خادم الجبيري للعطور يعمل بنجاح 🌸',
    endpoints: {
      perfumes: '/api/perfumes',
      categories: '/api/categories',
      brands: '/api/brands',
      health: '/api/health',
    },
  });
});

// مسار فحص الحالة
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'خادم الجبيري للعطور يعمل بنجاح',
    time: new Date().toISOString(),
  });
});

// تعيين المسارات
app.use('/api/perfumes', perfumeRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/brands', brandRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/upload', uploadRoutes);

// معالج الأخطاء العام
app.use(errorHandler);

const PORT = env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 خادم الجبيري للعطور يعمل على المنفذ ${PORT}`);
    });
  } catch (error) {
    console.error('فشل في بدء الخادم:', error);
  }
};

startServer();
