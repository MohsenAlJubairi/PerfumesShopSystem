// متحكم المصادقة - تسجيل الدخول وإدارة جلسة المسؤول
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import env from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

/**
 * توليد رمز JWT
 * @param {string} id - معرّف المسؤول
 * @returns {string} رمز JWT
 */
const generateToken = (id) => {
  return jwt.sign({ id }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRE,
  });
};

/**
 * @desc    تسجيل دخول المسؤول
 * @route   POST /api/auth/login
 * @access  عام
 */
export const login = async (req, res, next) => {
  try {
    const rawUsername = req.body?.username;
    const password = req.body?.password;
    const username = typeof rawUsername === 'string' ? rawUsername.trim() : '';

    // التحقق من وجود البيانات المطلوبة
    if (!username || !password) {
      return next(
        new AppError('يرجى إدخال اسم المستخدم وكلمة المرور', 400)
      );
    }

    // البحث عن المسؤول (باسم المستخدم أو البريد مع تجاهل حالة الأحرف) وتضمين كلمة المرور
    const escapedUsername = username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const admin = await Admin.findOne({
      $or: [
        { username: new RegExp(`^${escapedUsername}$`, 'i') },
        { email: username.toLowerCase() },
      ],
    }).select('+password');

    if (!admin) {
      return next(new AppError('بيانات الدخول غير صحيحة', 401));
    }

    // مقارنة كلمة المرور
    const isMatch = await admin.matchPassword(password);

    if (!isMatch) {
      return next(new AppError('بيانات الدخول غير صحيحة', 401));
    }

    // توليد الرمز
    const token = generateToken(admin._id);

    // إرسال الرد بدون كلمة المرور
    res.status(200).json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      token,
      data: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    جلب بيانات المسؤول الحالي
 * @route   GET /api/auth/me
 * @access  خاص (مسؤول فقط)
 */
export const getMe = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return next(new AppError('المسؤول غير موجود', 404));
    }

    res.status(200).json({
      success: true,
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};
