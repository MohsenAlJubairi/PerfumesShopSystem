// متحكم العلامات التجارية - جميع عمليات CRUD للعلامات التجارية
import Brand from '../models/Brand.js';
import Perfume from '../models/Perfume.js';
import { AppError } from '../middleware/errorHandler.js';

/**
 * @desc    جلب جميع العلامات التجارية النشطة مع عدد العطور
 * @route   GET /api/brands
 * @access  عام
 */
export const getAllBrands = async (req, res, next) => {
  try {
    // فلترة حسب الحالة
    const filter = req.query.all === 'true' ? {} : { isActive: true };

    const brands = await Brand.find(filter)
      .populate('perfumeCount')
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: brands.length,
      data: brands,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    جلب علامة تجارية واحدة بواسطة المعرّف
 * @route   GET /api/brands/:id
 * @access  عام
 */
export const getBrandById = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id).populate('perfumeCount');

    if (!brand) {
      return next(new AppError('العلامة التجارية غير موجودة', 404));
    }

    res.status(200).json({
      success: true,
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    إنشاء علامة تجارية جديدة
 * @route   POST /api/brands
 * @access  خاص (مسؤول فقط)
 */
export const createBrand = async (req, res, next) => {
  try {
    const brand = await Brand.create(req.body);

    res.status(201).json({
      success: true,
      message: 'تم إنشاء العلامة التجارية بنجاح',
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    تحديث علامة تجارية
 * @route   PUT /api/brands/:id
 * @access  خاص (مسؤول فقط)
 */
export const updateBrand = async (req, res, next) => {
  try {
    let brand = await Brand.findById(req.params.id);

    if (!brand) {
      return next(new AppError('العلامة التجارية غير موجودة', 404));
    }

    // تحديث البيانات
    Object.assign(brand, req.body);
    await brand.save();

    res.status(200).json({
      success: true,
      message: 'تم تحديث العلامة التجارية بنجاح',
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    حذف علامة تجارية (مع التحقق من عدم ارتباطها بعطور)
 * @route   DELETE /api/brands/:id
 * @access  خاص (مسؤول فقط)
 */
export const deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return next(new AppError('العلامة التجارية غير موجودة', 404));
    }

    // التحقق من عدم وجود عطور مرتبطة بهذه العلامة التجارية
    const perfumeCount = await Perfume.countDocuments({
      brand: req.params.id,
    });

    if (perfumeCount > 0) {
      return next(
        new AppError(
          `لا يمكن حذف هذه العلامة التجارية لأنها مرتبطة بـ ${perfumeCount} عطر. يرجى نقل أو حذف العطور أولاً`,
          400
        )
      );
    }

    await Brand.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'تم حذف العلامة التجارية بنجاح',
    });
  } catch (error) {
    next(error);
  }
};
