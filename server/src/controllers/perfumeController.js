// متحكم العطور - جميع عمليات CRUD للعطور
import Perfume from '../models/Perfume.js';
import { AppError } from '../middleware/errorHandler.js';

/**
 * @desc    جلب جميع العطور مع فلترة وبحث وترقيم
 * @route   GET /api/perfumes
 * @access  عام
 */
export const getAllPerfumes = async (req, res, next) => {
  try {
    // بناء كائن الفلترة
    const filter = { isActive: true };

    // فلترة حسب التصنيف
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // فلترة حسب العلامة التجارية
    if (req.query.brand) {
      filter.brand = req.query.brand;
    }

    // فلترة حسب نطاق السعر
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) {
        filter.price.$gte = Number(req.query.minPrice);
      }
      if (req.query.maxPrice) {
        filter.price.$lte = Number(req.query.maxPrice);
      }
    }

    // فلترة حسب التقييم
    if (req.query.rating) {
      filter.rating = { $gte: Number(req.query.rating) };
    }

    // البحث بالاسم أو الوصف
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    // الترتيب
    let sortOption = { createdAt: -1 }; // الأحدث أولاً افتراضياً
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price_asc':
          sortOption = { price: 1 };
          break;
        case 'price_desc':
          sortOption = { price: -1 };
          break;
        case 'rating':
          sortOption = { rating: -1 };
          break;
        case 'name':
          sortOption = { name: 1 };
          break;
        case 'oldest':
          sortOption = { createdAt: 1 };
          break;
        default:
          sortOption = { createdAt: -1 };
      }
    }

    // الترقيم (Pagination)
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const skip = (page - 1) * limit;

    // تنفيذ الاستعلام
    const [perfumes, total] = await Promise.all([
      Perfume.find(filter)
        .populate('brand', 'name slug logo')
        .populate('category', 'name slug')
        .sort(sortOption)
        .skip(skip)
        .limit(limit),
      Perfume.countDocuments(filter),
    ]);

    // حساب بيانات الترقيم
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      count: perfumes.length,
      total,
      page,
      totalPages,
      data: perfumes,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    جلب العطور المميزة
 * @route   GET /api/perfumes/featured
 * @access  عام
 */
export const getFeaturedPerfumes = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 8;

    const perfumes = await Perfume.find({ isFeatured: true, isActive: true })
      .populate('brand', 'name slug logo')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .limit(limit);

    res.status(200).json({
      success: true,
      count: perfumes.length,
      data: perfumes,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    جلب عطر واحد بواسطة الـ slug
 * @route   GET /api/perfumes/:slug
 * @access  عام
 */
export const getPerfumeBySlug = async (req, res, next) => {
  try {
    const perfume = await Perfume.findOne({ slug: req.params.slug })
      .populate('brand', 'name slug logo description')
      .populate('category', 'name slug description');

    if (!perfume) {
      return next(new AppError('العطر غير موجود', 404));
    }

    res.status(200).json({
      success: true,
      data: perfume,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    إنشاء عطر جديد
 * @route   POST /api/perfumes
 * @access  خاص (مسؤول فقط)
 */
export const createPerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.create(req.body);

    // جلب العطر مع البيانات المرتبطة
    const populatedPerfume = await Perfume.findById(perfume._id)
      .populate('brand', 'name slug logo')
      .populate('category', 'name slug');

    res.status(201).json({
      success: true,
      message: 'تم إنشاء العطر بنجاح',
      data: populatedPerfume,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    تحديث عطر
 * @route   PUT /api/perfumes/:id
 * @access  خاص (مسؤول فقط)
 */
export const updatePerfume = async (req, res, next) => {
  try {
    let perfume = await Perfume.findById(req.params.id);

    if (!perfume) {
      return next(new AppError('العطر غير موجود', 404));
    }

    // تحديث البيانات
    Object.assign(perfume, req.body);
    await perfume.save();

    // جلب العطر المحدث مع البيانات المرتبطة
    perfume = await Perfume.findById(perfume._id)
      .populate('brand', 'name slug logo')
      .populate('category', 'name slug');

    res.status(200).json({
      success: true,
      message: 'تم تحديث العطر بنجاح',
      data: perfume,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    حذف عطر
 * @route   DELETE /api/perfumes/:id
 * @access  خاص (مسؤول فقط)
 */
export const deletePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);

    if (!perfume) {
      return next(new AppError('العطر غير موجود', 404));
    }

    await Perfume.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'تم حذف العطر بنجاح',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    إحصائيات العطور للوحة التحكم
 * @route   GET /api/perfumes/stats
 * @access  خاص (مسؤول فقط)
 */
export const getPerfumeStats = async (req, res, next) => {
  try {
    // العدد الإجمالي
    const totalPerfumes = await Perfume.countDocuments();
    const activePerfumes = await Perfume.countDocuments({ isActive: true });
    const featuredPerfumes = await Perfume.countDocuments({ isFeatured: true });

    // إحصائيات حسب التصنيف
    const byCategory = await Perfume.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
        },
      },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'category',
        },
      },
      {
        $unwind: '$category',
      },
      {
        $project: {
          _id: 1,
          name: '$category.name',
          count: 1,
          avgPrice: { $round: ['$avgPrice', 2] },
        },
      },
    ]);

    // إحصائيات حسب العلامة التجارية
    const byBrand = await Perfume.aggregate([
      {
        $group: {
          _id: '$brand',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
        },
      },
      {
        $lookup: {
          from: 'brands',
          localField: '_id',
          foreignField: '_id',
          as: 'brand',
        },
      },
      {
        $unwind: '$brand',
      },
      {
        $project: {
          _id: 1,
          name: '$brand.name',
          count: 1,
          avgPrice: { $round: ['$avgPrice', 2] },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalPerfumes,
        activePerfumes,
        featuredPerfumes,
        byCategory,
        byBrand,
      },
    });
  } catch (error) {
    next(error);
  }
};
