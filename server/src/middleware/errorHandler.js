// وسيط معالجة الأخطاء - لمعالجة الأخطاء بشكل مركزي

/**
 * كلاس خطأ مخصص للتطبيق
 * يُستخدم لإنشاء أخطاء بكود حالة HTTP محدد
 */
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * وسيط معالجة الأخطاء العام
 * يتعامل مع أنواع مختلفة من الأخطاء ويرسل رد مناسب
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // طباعة الخطأ في وحدة التطوير
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ خطأ:', err);
  }

  // خطأ معرّف MongoDB غير صالح (CastError)
  if (err.name === 'CastError') {
    const message = 'المورد المطلوب غير موجود';
    error = new AppError(message, 404);
  }

  // خطأ القيمة المكررة (Duplicate Key)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    const message = `القيمة "${value}" موجودة بالفعل في الحقل "${field}"`;
    error = new AppError(message, 400);
  }

  // أخطاء التحقق من Mongoose (ValidationError)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    const message = messages.join('. ');
    error = new AppError(message, 400);
  }

  // خطأ رمز JWT غير صالح
  if (err.name === 'JsonWebTokenError') {
    const message = 'رمز المصادقة غير صالح';
    error = new AppError(message, 401);
  }

  // خطأ انتهاء صلاحية JWT
  if (err.name === 'TokenExpiredError') {
    const message = 'انتهت صلاحية رمز المصادقة';
    error = new AppError(message, 401);
  }

  // خطأ حجم الملف كبير جداً (Multer)
  if (err.code === 'LIMIT_FILE_SIZE') {
    const message = 'حجم الملف يتجاوز الحد المسموح (5 ميجابايت)';
    error = new AppError(message, 400);
  }

  // خطأ عدد الملفات كبير جداً (Multer)
  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    const message = 'عدد الملفات يتجاوز الحد المسموح';
    error = new AppError(message, 400);
  }

  // إرسال الرد
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'خطأ في الخادم الداخلي',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default errorHandler;
