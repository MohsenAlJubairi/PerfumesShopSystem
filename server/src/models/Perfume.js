// نموذج العطر - يحتوي على جميع بيانات المنتج
import mongoose from 'mongoose';
import slugify from 'slugify';

const perfumeSchema = new mongoose.Schema(
  {
    // اسم العطر
    name: {
      type: String,
      required: [true, 'اسم العطر مطلوب'],
      trim: true,
      maxlength: [200, 'اسم العطر يجب ألا يتجاوز 200 حرف'],
    },
    // الرابط المختصر (slug)
    slug: {
      type: String,
      unique: true,
    },
    // العلامة التجارية - مرتبط بنموذج Brand
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Brand',
      required: [true, 'العلامة التجارية مطلوبة'],
    },
    // التصنيف - مرتبط بنموذج Category
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'التصنيف مطلوب'],
    },
    // وصف العطر
    description: {
      type: String,
      required: [true, 'وصف العطر مطلوب'],
      maxlength: [2000, 'الوصف يجب ألا يتجاوز 2000 حرف'],
    },
    // السعر الأساسي
    price: {
      type: Number,
      required: [true, 'السعر مطلوب'],
      min: [0, 'السعر يجب أن يكون أكبر من أو يساوي صفر'],
    },
    // الأحجام المتوفرة مع أسعارها
    sizes: [
      {
        size: {
          type: Number,
          required: [true, 'حجم العبوة مطلوب'],
        },
        price: {
          type: Number,
          required: [true, 'سعر الحجم مطلوب'],
          min: [0, 'السعر يجب أن يكون أكبر من أو يساوي صفر'],
        },
      },
    ],
    // صور العطر
    images: [
      {
        type: String,
      },
    ],
    // التقييم
    rating: {
      type: Number,
      min: [0, 'التقييم يجب أن يكون بين 0 و 5'],
      max: [5, 'التقييم يجب أن يكون بين 0 و 5'],
      default: 0,
    },
    // هل العطر مميز (يظهر في الصفحة الرئيسية)
    isFeatured: {
      type: Boolean,
      default: false,
    },
    // هل العطر نشط (متاح للعرض)
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // إضافة حقول createdAt و updatedAt تلقائياً
  }
);

// إنشاء الـ slug تلقائياً من اسم العطر قبل الحفظ
perfumeSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
      locale: 'ar',
    });
    // إضافة طابع زمني لضمان التفرد
    if (!this.slug || this.slug === '') {
      this.slug = `perfume-${Date.now()}`;
    }
  }
  next();
});

// فهارس لتحسين أداء الاستعلامات
perfumeSchema.index({ category: 1 });
perfumeSchema.index({ brand: 1 });
perfumeSchema.index({ isFeatured: 1 });
perfumeSchema.index({ price: 1 });
perfumeSchema.index({ name: 'text', description: 'text' });

const Perfume = mongoose.model('Perfume', perfumeSchema);

export default Perfume;
