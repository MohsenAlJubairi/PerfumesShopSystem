// نموذج رسائل التواصل - لتخزين رسائل الزوار
import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema(
  {
    // اسم المرسل
    name: {
      type: String,
      required: [true, 'الاسم مطلوب'],
      trim: true,
      maxlength: [100, 'الاسم يجب ألا يتجاوز 100 حرف'],
    },
    // البريد الإلكتروني
    email: {
      type: String,
      required: [true, 'البريد الإلكتروني مطلوب'],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'يرجى إدخال بريد إلكتروني صحيح',
      ],
    },
    // رقم الهاتف
    phone: {
      type: String,
      trim: true,
      maxlength: [20, 'رقم الهاتف يجب ألا يتجاوز 20 رقم'],
    },
    // موضوع الرسالة
    subject: {
      type: String,
      required: [true, 'الموضوع مطلوب'],
      trim: true,
      maxlength: [200, 'الموضوع يجب ألا يتجاوز 200 حرف'],
    },
    // نص الرسالة
    message: {
      type: String,
      required: [true, 'نص الرسالة مطلوب'],
      maxlength: [2000, 'الرسالة يجب ألا تتجاوز 2000 حرف'],
    },
    // هل تم قراءة الرسالة
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// فهرس لترتيب الرسائل حسب حالة القراءة والتاريخ
contactMessageSchema.index({ isRead: 1, createdAt: -1 });

const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);

export default ContactMessage;
