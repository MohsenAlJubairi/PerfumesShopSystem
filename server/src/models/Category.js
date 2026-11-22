// نموذج التصنيف - لتنظيم العطور حسب النوع
import mongoose from 'mongoose';
import slugify from 'slugify';

const categorySchema = new mongoose.Schema(
  {
    // اسم التصنيف
    name: {
      type: String,
      required: [true, 'اسم التصنيف مطلوب'],
      trim: true,
      unique: true,
      maxlength: [100, 'اسم التصنيف يجب ألا يتجاوز 100 حرف'],
    },
    // الرابط المختصر
    slug: {
      type: String,
      unique: true,
    },
    // وصف التصنيف
    description: {
      type: String,
      maxlength: [500, 'الوصف يجب ألا يتجاوز 500 حرف'],
    },
    // صورة التصنيف
    image: {
      type: String,
    },
    // هل التصنيف نشط
    isActive: {
      type: Boolean,
      default: true,
    },
    // ترتيب العرض
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// إنشاء الـ slug تلقائياً من اسم التصنيف
categorySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
      locale: 'ar',
    });
    if (!this.slug || this.slug === '') {
      this.slug = `category-${Date.now()}`;
    }
  }
  next();
});

// حقل افتراضي لعدد العطور في هذا التصنيف
categorySchema.virtual('perfumeCount', {
  ref: 'Perfume',
  localField: '_id',
  foreignField: 'category',
  count: true,
});

const Category = mongoose.model('Category', categorySchema);

export default Category;
