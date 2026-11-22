// متحكم التصنيفات - جميع عمليات CRUD للتصنيفات
import Category from '../models/Category.js';
import Perfume from '../models/Perfume.js';
import { AppError } from '../middleware/errorHandler.js';

/**
 * @desc    جلب جميع التصنيفات النشطة مع عدد العطور
 * @route   GET /api/categories
 * @access  عام
 */
export const getAllCategories = async (req, res, next) => {
  try {
    // فلترة حسب الحالة - إظهار الكل للمسؤول أو النشط فقط للعام
    const filter = req.query.all === 'true' ? {} : { isActive: true };

    const categories = await Category.find(filter)
      .populate('perfumeCount')
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    جلب تصنيف واحد بواسطة المعرّف
 * @route   GET /api/categories/:id
 * @access  عام
 */
export const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id).populate(
      'perfumeCount'
    );

    if (!category) {
      return next(new AppError('التصنيف غير موجود', 404));
    }

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    إنشاء تصنيف جديد
 * @route   POST /api/categories
 * @access  خاص (مسؤول فقط)
 */
export const createCategory = async (req, res, next) => {
  try {
    const category = await Category.create(req.body);

    res.status(201).json({
      success: true,
      message: 'تم إنشاء التصنيف بنجاح',
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    تحديث تصنيف
 * @route   PUT /api/categories/:id
 * @access  خاص (مسؤول فقط)
 */
export const updateCategory = async (req, res, next) => {
  try {
    let category = await Category.findById(req.params.id);

    if (!category) {
      return next(new AppError('التصنيف غير موجود', 404));
    }

    // تحديث البيانات
    Object.assign(category, req.body);
    await category.save();

    res.status(200).json({
      success: true,
      message: 'تم تحديث التصنيف بنجاح',
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    حذف تصنيف (مع التحقق من عدم ارتباطه بعطور)
 * @route   DELETE /api/categories/:id
 * @access  خاص (مسؤول فقط)
 */
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return next(new AppError('التصنيف غير موجود', 404));
    }

    // التحقق من عدم وجود عطور مرتبطة بهذا التصنيف
    const perfumeCount = await Perfume.countDocuments({
      category: req.params.id,
    });

    if (perfumeCount > 0) {
      return next(
        new AppError(
          `لا يمكن حذف هذا التصنيف لأنه مرتبط بـ ${perfumeCount} عطر. يرجى نقل أو حذف العطور أولاً`,
          400
        )
      );
    }

    await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'تم حذف التصنيف بنجاح',
    });
  } catch (error) {
    next(error);
  }
};
