// وسيط رفع الملفات - إعدادات Multer لرفع الصور
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

// الحصول على مسار المجلد الحالي
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// إعداد مكان التخزين على القرص
const storage = multer.diskStorage({
  // مجلد التخزين
  destination: function (req, file, cb) {
    const uploadPath = path.resolve(__dirname, '../../uploads');
    cb(null, uploadPath);
  },
  // اسم الملف - يتم توليد اسم فريد
  filename: function (req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

// فلتر نوع الملفات - السماح بالصور فقط
const fileFilter = (req, file, cb) => {
  // أنواع الصور المسموح بها
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error('نوع الملف غير مسموح. الأنواع المسموحة: jpeg, jpg, png, webp'),
      false
    );
  }
};

// إعداد Multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // الحد الأقصى 5 ميجابايت
  },
});

// رفع صورة واحدة
export const uploadSingle = upload.single('image');

// رفع عدة صور (5 كحد أقصى)
export const uploadMultiple = upload.array('images', 5);
