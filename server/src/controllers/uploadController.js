// متحكم رفع الملفات - دعم التخزين المحلي أو السحابي عبر Cloudinary
import fs from 'fs';
import { v2 as cloudinary } from 'cloudinary';
import env from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

// التحقق من توفر إعدادات Cloudinary
const isCloudinaryConfigured = Boolean(
  env.CLOUDINARY_CLOUD_NAME &&
  env.CLOUDINARY_API_KEY &&
  env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
  });
}

/**
 * @desc    رفع صورة واحدة (إلى Cloudinary إن وُجد أو محلياً)
 * @route   POST /api/upload
 * @access  خاص (مسؤول فقط)
 */
export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(new AppError('يرجى اختيار صورة للرفع', 400));
    }

    if (isCloudinaryConfigured) {
      // رفع الصورة إلى سحابة Cloudinary المجانية
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'aljubairi_perfumes',
      });

      // حذف الملف المؤقت من السيرفر لتوفير المساحة
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error('تحذير: تعذر حذف الملف المؤقت:', err.message);
      }

      return res.status(200).json({
        success: true,
        message: 'تم رفع الصورة بنجاح إلى Cloudinary',
        url: result.secure_url,
      });
    }

    // الوضع المحلي الافتراضي
    const url = `/uploads/${req.file.filename}`;
    res.status(200).json({
      success: true,
      message: 'تم رفع الصورة بنجاح',
      url,
    });
  } catch (error) {
    // في حال حدوث خطأ، حاول تنظيف الملف المؤقت
    if (req.file?.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {}
    }
    next(error);
  }
};

/**
 * @desc    رفع عدة صور
 * @route   POST /api/upload/multiple
 * @access  خاص (مسؤول فقط)
 */
export const uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return next(new AppError('يرجى اختيار صور للرفع', 400));
    }

    if (isCloudinaryConfigured) {
      const uploadPromises = req.files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'aljubairi_perfumes',
        });
        try {
          fs.unlinkSync(file.path);
        } catch (e) {}
        return result.secure_url;
      });

      const urls = await Promise.all(uploadPromises);

      return res.status(200).json({
        success: true,
        message: `تم رفع ${urls.length} صورة بنجاح إلى Cloudinary`,
        urls,
      });
    }

    // الوضع المحلي الافتراضي
    const urls = req.files.map((file) => `/uploads/${file.filename}`);
    res.status(200).json({
      success: true,
      message: `تم رفع ${req.files.length} صورة بنجاح`,
      urls,
    });
  } catch (error) {
    if (req.files) {
      req.files.forEach((file) => {
        try {
          fs.unlinkSync(file.path);
        } catch (e) {}
      });
    }
    next(error);
  }
};
