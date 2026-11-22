import mongoose from 'mongoose';
import env from '../config/env.js';
import Category from '../models/Category.js';
import Brand from '../models/Brand.js';
import Admin from '../models/Admin.js';
import Perfume from '../models/Perfume.js';
import ContactMessage from '../models/ContactMessage.js';

const seedDatabase = async () => {
  try {
    console.log('🔄 جاري الاتصال بقاعدة البيانات لزرع البيانات التجريبية...');
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ تم الاتصال بنجاح.');

    // مسح البيانات القديمة
    console.log('🗑️ جاري تنظيف البيانات القديمة...');
    await Promise.all([
      Category.deleteMany({}),
      Brand.deleteMany({}),
      Admin.deleteMany({}),
      Perfume.deleteMany({}),
      ContactMessage.deleteMany({}),
    ]);

    // 1. إنشاء حساب المسؤول
    console.log('👤 جاري إنشاء حساب المدير الافتراضي...');
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@aljubairi.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log(`✅ تم إنشاء المدير: ${admin.username} (كلمة المرور: admin123)`);

    // 2. إنشاء التصنيفات
    console.log('🏷️ جاري إنشاء التصنيفات...');
    const categories = await Category.create([
      {
        name: 'عطور رجالية',
        description: 'تشكيلة مميزة من أفخم العطور الرجالية الجذابة التي تمنحك حضوراً وهيبة لا تُنسى.',
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
        order: 1,
      },
      {
        name: 'عطور نسائية',
        description: 'باقة من أروع العطور النسائية الفاتنة برائحة الزهور والفواكه والنفحات الشرقية الساحرة.',
        image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80',
        order: 2,
      },
      {
        name: 'عطور للجنسين',
        description: 'توليفات عطرية راقية واستثنائية تناسب ذوق كلا الجنسين بمزيج متوازن وفريد.',
        image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
        order: 3,
      },
    ]);
    console.log(`✅ تم إنشاء ${categories.length} تصنيفات.`);

    // 3. إنشاء العلامات التجارية
    console.log('🏛️ جاري إنشاء الماركات العالمية...');
    const brands = await Brand.create([
      {
        name: 'شانيل (Chanel)',
        description: 'دار أزياء وعطور فرنسية فاخرة تأسست عام 1910 وتعتبر رمزاً للأناقة الخالدة.',
        logo: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'ديور (Dior)',
        description: 'أيقونة الفخامة والجمال الباريسي مع أشهر الابتكارات العطرية في العالم.',
        logo: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'توم فورد (Tom Ford)',
        description: 'جرأة الفخامة العصرية ونفحات العود والجلد النادر والأناقة الأمريكية المتميزة.',
        logo: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'جورجيو أرماني (Giorgio Armani)',
        description: 'عطور إيطالية راقية تمزج بين البساطة والرقي والجاذبية الطبيعية.',
        logo: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'فرزاتشي (Versace)',
        description: 'طاقة البحر الأبيض المتوسط والفخامة الإيطالية النابضة بالحياة والشغف.',
        logo: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'كريد (Creed)',
        description: 'دار عطور ملكية عريقة تأسست في لندن عام 1760 مشهورة بالمكونات الطبيعية النادرة.',
        logo: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=300&q=80',
      },
    ]);
    console.log(`✅ تم إنشاء ${brands.length} علامات تجارية.`);

    const menCat = categories[0]._id;
    const womenCat = categories[1]._id;
    const unisexCat = categories[2]._id;

    const chanel = brands[0]._id;
    const dior = brands[1]._id;
    const tomFord = brands[2]._id;
    const armani = brands[3]._id;
    const versace = brands[4]._id;
    const creed = brands[5]._id;

    // 4. إنشاء العطور
    console.log('🌸 جاري إنشاء تشكيلة العطور...');
    const perfumes = await Perfume.create([
      // عطور رجالية
      {
        name: 'بلو دي شانيل (Bleu de Chanel)',
        brand: chanel,
        category: menCat,
        description: 'عطر خشبي عطري آسر يجسد روح الرجل المستقل والمقدام. يبدأ بنفحات حمضية منعشة من الجريب فروت والليمون مع قلب من الزنجبيل وجوزة الطيب، ويستقر على قاعدة غنية من خشب الصندل واللبان والأرز.',
        price: 580,
        sizes: [
          { size: 50, price: 440 },
          { size: 100, price: 580 },
          { size: 150, price: 720 },
        ],
        images: [
          'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.9,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'سوفاج ديور (Sauvage Dior)',
        brand: dior,
        category: menCat,
        description: 'عطر منعش وقوي مستوحى من الصحراء الشاسعة تحت سماء زرقاء متلألئة. يتميز بنفحات البرغموت الكالابري الحار ولمسات الأمبروكسان الخشبية الفاخرة.',
        price: 540,
        sizes: [
          { size: 60, price: 420 },
          { size: 100, price: 540 },
          { size: 200, price: 790 },
        ],
        images: [
          'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.8,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'كريد أفينتوس (Creed Aventus)',
        brand: creed,
        category: menCat,
        description: 'عطر القوة والنجاح الملكي، يمزج بين الأناناس والكشمش الأسود مع خشب البتولا والباتشولي والمسك النقي. رمز الهيبة والتميز العصري.',
        price: 1350,
        sizes: [
          { size: 50, price: 950 },
          { size: 100, price: 1350 },
        ],
        images: [
          'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 5.0,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'أكوا دي جيو برفوم (Acqua Di Gio Parfum)',
        brand: armani,
        category: menCat,
        description: 'تجربة بحرية مكثفة وغامرة تجمع بين نسيم البحر المتوسط، إكليل الجبل العطري، والبخور العميق مع خشب الباتشولي.',
        price: 490,
        sizes: [
          { size: 75, price: 420 },
          { size: 125, price: 490 },
        ],
        images: [
          'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.7,
        isFeatured: false,
        isActive: true,
      },

      // عطور نسائية
      {
        name: 'كوكو مادموزيل (Coco Mademoiselle)',
        brand: chanel,
        category: womenCat,
        description: 'عطر شرقي منعش للشخصية الجريئة والحرة. تتناغم فيه زهور الياسمين التركي والورد مع نفحات البرتقال المنعش وقاعدة الباتشولي الدافئ والفانيليا.',
        price: 620,
        sizes: [
          { size: 50, price: 480 },
          { size: 100, price: 620 },
        ],
        images: [
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.9,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'ميس ديور بلومينج بوكيه (Miss Dior Blooming Bouquet)',
        brand: dior,
        category: womenCat,
        description: 'قصيدة عطرية غنائية تحتفي بجمال الزهور، تجمع بين أزهار الفاوانيا وبتلات الورد الدمشقي مع لمسات المسك الأبيض الناعم.',
        price: 520,
        sizes: [
          { size: 50, price: 410 },
          { size: 100, price: 520 },
        ],
        images: [
          'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.8,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'فرزاتشي برايت كريستال (Bright Crystal)',
        brand: versace,
        category: womenCat,
        description: 'جوهرة نقية مضيئة، عطر زهري برائحة الرمان اللامع وزهرة اللوتس والماغنوليا مع لمسات دافئة من العنبر والمسك.',
        price: 430,
        sizes: [
          { size: 50, price: 330 },
          { size: 90, price: 430 },
        ],
        images: [
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.6,
        isFeatured: false,
        isActive: true,
      },
      {
        name: 'سي إنتنس (Si Intense by Armani)',
        brand: armani,
        category: womenCat,
        description: 'عطر المرأة القوية والواثقة، رحيق الكشمش الأسود مع الورد الدمشقي وزيت الدافانا مع لمسات الباتشولي وفانيليا بوربون.',
        price: 570,
        sizes: [
          { size: 50, price: 450 },
          { size: 100, price: 570 },
        ],
        images: [
          'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.7,
        isFeatured: false,
        isActive: true,
      },

      // عطور للجنسين
      {
        name: 'توم فورد عود وود (Tom Ford Oud Wood)',
        brand: tomFord,
        category: unisexCat,
        description: 'تحفة عطرية فاخرة تدور حول خشب العود النادر، ممزوجاً مع خشب الورد، الحبهان، الفلفل الصيني وحبوب التونكا والعنبر الساحر.',
        price: 1100,
        sizes: [
          { size: 50, price: 780 },
          { size: 100, price: 1100 },
        ],
        images: [
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.9,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'توم فورد توباكو فانيل (Tobacco Vanille)',
        brand: tomFord,
        category: unisexCat,
        description: 'عطر دافئ وفاخر يستحضر أجواء النوادي الإنجليزية الكلاسيكية بأوراق التبغ الفاخرة، الفانيليا العطرية، الكاكاو وحبوب التونكا.',
        price: 1150,
        sizes: [
          { size: 50, price: 820 },
          { size: 100, price: 1150 },
        ],
        images: [
          'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 5.0,
        isFeatured: true,
        isActive: true,
      },
      {
        name: 'كريد سيلفر ماونتن ووتر (Silver Mountain Water)',
        brand: creed,
        category: unisexCat,
        description: 'عطر نقي ومنعش مستوحى من تدفق المياه العذبة بين جبال الألب السويسرية، مع الشاي الأخضر والكشمش الأسود والبرغموت والمسك.',
        price: 1250,
        sizes: [
          { size: 50, price: 890 },
          { size: 100, price: 1250 },
        ],
        images: [
          'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.8,
        isFeatured: false,
        isActive: true,
      },
      {
        name: 'شانيل لو ليون (Le Lion de Chanel)',
        brand: chanel,
        category: unisexCat,
        description: 'عطر شرقي دافئ ومخملي يمثل البرج الفلكي لغابرييل شانيل، يجمع بين اللبان واللابدانوم والبرغموت مع الفانيليا وخشب الصندل.',
        price: 980,
        sizes: [
          { size: 75, price: 740 },
          { size: 200, price: 1350 },
        ],
        images: [
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
        ],
        rating: 4.8,
        isFeatured: false,
        isActive: true,
      },
    ]);
    console.log(`✅ تم إنشاء ${perfumes.length} عطور بنجاح.`);

    // 5. إنشاء رسائل تواصل تجريبية
    console.log('💬 جاري إنشاء رسائل تواصل تجريبية...');
    await ContactMessage.create([
      {
        name: 'عبدالله السعيد',
        email: 'abdullah@example.com',
        phone: '+966501234567',
        subject: 'استفسار عن توفر عطر توم فورد',
        message: 'السلام عليكم، هل عطر توم فورد عود وود متوفر بحجم 100 مل لديكم للتسليم الفوري في الرياض؟ شكراً لكم.',
        isRead: false,
      },
      {
        name: 'سارة العتيبي',
        email: 'sara@example.com',
        phone: '+966559876543',
        subject: 'طلب عينات تجربة',
        message: 'مرحباً، هل يتوفر لديكم بكج عينات للعطور النسائية قبل الشراء؟ أرجو التواصل معي.',
        isRead: true,
      },
    ]);
    console.log('✅ تم إنشاء رسائل التواصل التجريبية.');

    console.log('\n🎉 اكتملت عملية تهيئة البيانات بنجاح تام!');
    process.exit(0);
  } catch (error) {
    console.error('❌ خطأ أثناء زرع البيانات:', error);
    process.exit(1);
  }
};

seedDatabase();
