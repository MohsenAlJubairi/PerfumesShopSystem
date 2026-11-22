// نموذج العلامة التجارية
import mongoose from 'mongoose';
import slugify from 'slugify';

const brandSchema = new mongoose.Schema(
  {
    // اسم العلامة التجارية
    name: {
      type: String,
      required: [true, 'اسم العلامة التجارية مطلوب'],
      trim: true,
      unique: true,
      maxlength: [100, 'اسم العلامة التجارية يجب ألا يتجاوز 100 حرف'],
    },
    // الرابط المختصر
    slug: {
      type: String,
      unique: true,
    },
    // شعار العلامة التجارية
    logo: {
      type: String,
    },
    // وصف العلامة التجارية
    description: {
      type: String,
      maxlength: [500, 'الوصف يجب ألا يتجاوز 500 حرف'],
    },
    // هل العلامة التجارية نشطة
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// إنشاء الـ slug تلقائياً من اسم العلامة التجارية
brandSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
      locale: 'ar',
    });
    if (!this.slug || this.slug === '') {
      this.slug = `brand-${Date.now()}`;
    }
  }
  next();
});

// حقل افتراضي لعدد العطور لهذه العلامة التجارية
brandSchema.virtual('perfumeCount', {
  ref: 'Perfume',
  localField: '_id',
  foreignField: 'brand',
  count: true,
});

const Brand = mongoose.model('Brand', brandSchema);

export default Brand;
