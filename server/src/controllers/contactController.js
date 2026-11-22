// متحكم رسائل التواصل - إدارة رسائل الزوار
import { validationResult } from 'express-validator';
import ContactMessage from '../models/ContactMessage.js';
import { AppError } from '../middleware/errorHandler.js';

/**
 * @desc    إرسال رسالة تواصل (من الزوار)
 * @route   POST /api/contact
 * @access  عام
 */
export const sendMessage = async (req, res, next) => {
  try {
    // التحقق من صحة البيانات المدخلة
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const messages = errors.array().map((err) => err.msg);
      return next(new AppError(messages.join('. '), 400));
    }

    const { name, email, phone, subject, message } = req.body;

    const contactMessage = await ContactMessage.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً',
      data: contactMessage,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    جلب جميع الرسائل مع ترقيم
 * @route   GET /api/contact
 * @access  خاص (مسؤول فقط)
 */
export const getMessages = async (req, res, next) => {
  try {
    // الترقيم
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    // فلترة حسب حالة القراءة
    const filter = {};
    if (req.query.isRead !== undefined) {
      filter.isRead = req.query.isRead === 'true';
    }

    const [messages, total] = await Promise.all([
      ContactMessage.find(filter)
        .sort({ createdAt: -1 }) // الأحدث أولاً
        .skip(skip)
        .limit(limit),
      ContactMessage.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      count: messages.length,
      total,
      page,
      totalPages,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    تحديد رسالة كمقروءة
 * @route   PUT /api/contact/:id/read
 * @access  خاص (مسؤول فقط)
 */
export const markAsRead = async (req, res, next) => {
  try {
    const message = await ContactMessage.findById(req.params.id);

    if (!message) {
      return next(new AppError('الرسالة غير موجودة', 404));
    }

    message.isRead = true;
    await message.save();

    res.status(200).json({
      success: true,
      message: 'تم تحديد الرسالة كمقروءة',
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    حذف رسالة
 * @route   DELETE /api/contact/:id
 * @access  خاص (مسؤول فقط)
 */
export const deleteMessage = async (req, res, next) => {
  try {
    const message = await ContactMessage.findById(req.params.id);

    if (!message) {
      return next(new AppError('الرسالة غير موجودة', 404));
    }

    await ContactMessage.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'تم حذف الرسالة بنجاح',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    عدد الرسائل غير المقروءة
 * @route   GET /api/contact/unread-count
 * @access  خاص (مسؤول فقط)
 */
export const getUnreadCount = async (req, res, next) => {
  try {
    const count = await ContactMessage.countDocuments({ isRead: false });

    res.status(200).json({
      success: true,
      data: { unreadCount: count },
    });
  } catch (error) {
    next(error);
  }
};
