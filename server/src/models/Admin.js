// نموذج المسؤول (الأدمن) - لإدارة النظام
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema(
  {
    // اسم المستخدم
    username: {
      type: String,
      required: [true, 'اسم المستخدم مطلوب'],
      unique: true,
      trim: true,
      minlength: [3, 'اسم المستخدم يجب أن يكون 3 أحرف على الأقل'],
      maxlength: [50, 'اسم المستخدم يجب ألا يتجاوز 50 حرف'],
    },
    // البريد الإلكتروني
    email: {
      type: String,
      required: [true, 'البريد الإلكتروني مطلوب'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'يرجى إدخال بريد إلكتروني صحيح',
      ],
    },
    // كلمة المرور
    password: {
      type: String,
      required: [true, 'كلمة المرور مطلوبة'],
      minlength: [6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'],
      select: false, // لا يتم إرجاعها في الاستعلامات افتراضياً
    },
    // دور المسؤول
    role: {
      type: String,
      enum: {
        values: ['admin', 'editor'],
        message: 'الدور يجب أن يكون admin أو editor',
      },
      default: 'admin',
    },
  },
  {
    timestamps: true,
  }
);

// تشفير كلمة المرور قبل الحفظ
adminSchema.pre('save', async function (next) {
  // فقط إذا تم تعديل كلمة المرور
  if (!this.isModified('password')) {
    return next();
  }

  try {
    // توليد الـ salt وتشفير كلمة المرور
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// مقارنة كلمة المرور المدخلة بالمشفرة
adminSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const Admin = mongoose.model('Admin', adminSchema);

export default Admin;
