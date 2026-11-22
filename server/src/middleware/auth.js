// وسيط المصادقة - للتحقق من هوية المسؤول باستخدام JWT
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import env from '../config/env.js';

/**
 * وسيط الحماية - يتحقق من وجود وصلاحية رمز JWT
 * يستخرج الرمز من ترويسة Authorization (Bearer token)
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    // التحقق من وجود ترويسة Authorization
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    // إذا لم يتم العثور على الرمز
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'غير مصرح لك بالوصول. يرجى تسجيل الدخول',
      });
    }

    // التحقق من صلاحية الرمز
    const decoded = jwt.verify(token, env.JWT_SECRET);

    // البحث عن المسؤول في قاعدة البيانات
    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'المسؤول المرتبط بهذا الرمز غير موجود',
      });
    }

    // إرفاق بيانات المسؤول بالطلب
    req.admin = admin;
    next();
  } catch (error) {
    // معالجة أخطاء JWT
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'رمز المصادقة غير صالح',
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'انتهت صلاحية رمز المصادقة. يرجى تسجيل الدخول مجدداً',
      });
    }

    return res.status(401).json({
      success: false,
      message: 'غير مصرح لك بالوصول',
    });
  }
};

/**
 * وسيط التفويض - يتحقق من أن المسؤول لديه الدور المطلوب
 * @param  {...string} roles - الأدوار المسموح بها
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.admin.role)) {
      return res.status(403).json({
        success: false,
        message: `الدور "${req.admin.role}" غير مصرح له بالوصول لهذا المورد`,
      });
    }
    next();
  };
};
