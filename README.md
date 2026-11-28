# 🌸 الجبيري للعطور | Al-Jubairi Perfumes Shop System

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%2F%20Local-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-purple?style=for-the-badge)

**نظام متكامل واحترافي لإدارة وعرض كتالوج العطور الفاخرة، يجمع بين متجر إلكتروني أنيق ولوحة تحكم إدارية متقدمة.**

[المميزات](#-المميزات-الرئيسية) •
[التقنيات](#-التقنيات-المستخدمة) •
[هيكل المشروع](#-هيكل-المشروع) •
[التشغيل المحلي](#-التشغيل-المحلي) •
[المتغيرات البيئية](#-إعداد-المتغيرات-البيئية) •
[بيانات الدخول](#-بيانات-الدخول-الافتراضية) •
[دليل النشر](#-دليل-النشر-السحابي)

</div>

---

## 🌟 نظرة عامة (Overview)

**نظام الجبيري للعطور (Perfumes Shop System)** هو منصة ويب عصرية متكاملة تم تطويرها بأحدث تقنيات الويب (MERN Stack الحديث مع Vite). تم تصميم النظام لتقديم تجربة تسوق راقية تلائم العلامات التجارية الفاخرة، مع واجهة مستخدم متناسقة باللونين البنفسجي الملكي والذهبي، وتدعم اللغة العربية بالكامل (RTL) مع استجابة مثالية لجميع أحجام الشاشات.

يتضمن النظام **واجهة زوار فاخرة** تتيح استعراض العطور وتفاصيلها مع إمكانية الطلب المباشر عبر واتساب، بالإضافة إلى **لوحة تحكم إدارية متطورة** تمكّن المشرفين من إدارة المنتجات، التصنيفات، الماركات، استلام الرسائل، ومتابعة الرسوم البيانية والإحصائيات بدقة عالية.

---

## ✨ المميزات الرئيسية

### 🛍️ الواجهة العامة (Storefront)
- **تصميم ملكي فاخر (Luxury UI/UX):** نظام ألوان مخصص (بنفسجي ملكي + ذهبي لامع) مع خطوط عربية أنيقة ومؤثرات حركية ناعمة.
- **كتالوج تفاعلي ذكي (Smart Catalog):**
  - تصفية متقدمة حسب الفئة (رجالي، نسائي، للجنسين، شرقي، إلخ).
  - تصفية حسب العلامة التجارية ونطاق الأسعار.
  - فرز متعدد (الأحدث، الأعلى تقييماً، الأقل/الأعلى سعراً).
- **نافذة بحث فورية وسريعة (Live Search Modal):** بحث لحظي بالاسم أو الوصف مع معاينة مباشرة للمنتجات.
- **صفحة تفاصيل العطر (Product Details):**
  - معرض صور عالي الدقة.
  - تفاصيل النوتات العطرية الثلاث: **العليا (Top Notes)**، **الوسطى (Heart Notes)**، و**القاعدية (Base Notes)**.
  - معلومات الحجم، التركيز، السعر، وحالة التوفر.
  - زر طلب مباشر فوري عبر تطبيق واتساب يتضمن تفاصيل العطر المختار تلقائياً.
- **تواصل فوري:** نموذج اتصال تفاعلي مربوط بقاعدة البيانات لإرسال استفسارات العملاء.

### 🛡️ لوحة التحكم الإدارية (Admin Dashboard)
- **نظام مصادقة وأمان مشدد:** تسجيل دخول محمي برمز JWT مشفّر مع صلاحيات وصول خاصة للمشرف.
- **لوحة إحصائيات متكاملة (Analytics & Charts):**
  - عدادات سريعة لعدد العطور، الماركات، الأقسام، والرسائل الجديدة.
  - رسوم بيانية تفاعلية مدعومة بـ **Chart.js**.
- **إدارة العطور (CRUD):** إضافة، تعديل، حذف، وتفعيل/تعطيل ظهور المنتجات مع محرر شامل لجميع الخصائص.
- **رفع الصور (Image Uploads):** دعم رفع وحفظ الصور محلياً مع دعم كامل للرفع السحابي عبر **Cloudinary**.
- **إدارة الفئات والعلامات التجارية:** واجهات مخصصة لإضافة وتعديل التصنيفات والبراندات بسهولة.
- **صندوق الرسائل (Messages Center):** استعراض رسائل الزوار مع إمكانية تمييز الرسائل كمقروءة والرد السريع.
- **تقارير دورية:** إحصائيات مفصلة عن المنتجات الأكثر طلباً والأعلى تقييماً.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

### 💻 الواجهة الأمامية (Client)
| المكتبة / الأداة | الإصدار | الوظيفة |
|---|---|---|
| **React** | `^18.3.1` | مكتبة بناء واجهة المستخدم |
| **Vite** | `^6.0.0` | بيئة التطوير وأداة البناء فائقة السرعة |
| **React Router DOM** | `^6.28.0` | إدارة التنقل وتوجيه الصفحات (SPA Routing) |
| **Axios** | `^1.7.7` | إدارة طلبات HTTP مع الخادم والـ Interceptors |
| **Chart.js & React-Chartjs-2** | `^4.4.6` | رسم المخططات البيانية التفاعلية |
| **React Icons** | `^5.3.0` | حزم أيقونات عصرية |
| **Swiper** | `^11.1.14` | سلايدر عرض المنتجات والبانرات |
| **React Toastify** | `^10.0.6` | إشعارات وتنبيهات تفاعلية للمستخدم |
| **React Dropzone** | `^14.2.9` | سحب وإفلات الصور لرفعها بسهولة |

### ⚙️ الخادم الخلفي (Server)
| الحزمة / التقنية | الإصدار | الوظيفة |
|---|---|---|
| **Node.js** | `18+` | بيئة تشغيل جافاسكريبت للخادم |
| **Express** | `^4.21.0` | إطار عمل بناء الـ RESTful API |
| **MongoDB & Mongoose** | `^8.8.0` | قاعدة بيانات NoSQL ونمذجة الكائنات |
| **JWT (JsonWebToken)** | `^9.0.2` | إنشاء وتوثيق جلسات المشرفين بأمان |
| **Bcryptjs** | `^2.4.3` | تشفير كلمات المرور الحساسة (Hashing) |
| **Multer** | `^1.4.5` | معالجة ورفع الملفات والصور |
| **Cloudinary SDK** | `^2.11.0` | استضافة الصور على السحابة (اختياري) |
| **Express Validator** | `^7.2.0` | التحقق من صحة المدخلات وحمايتها |
| **Slugify** | `^1.6.6` | تحويل أسماء المنتجات لروابط صديقة لـ SEO |

---

## 📁 هيكل المشروع (Project Structure)

```text
PerfumesShopSystem/
├── client/                      # الواجهة الأمامية (Frontend React)
│   ├── public/                  # الملفات العامة والثابتة
│   │   └── _redirects           # إعادة التوجيه لـ SPA على Netlify / Vercel
│   ├── src/
│   │   ├── api/                 # إعدادات عميل Axios ونقاط الاتصال
│   │   ├── components/          # مكونات الواجهة القابلة لإعادة الاستخدام
│   │   │   ├── admin/           # مكونات لوحة التحكم
│   │   │   ├── common/          # المكونات المشتركة (Navbar, Footer, Search)
│   │   │   ├── home/            # أقسام الصفحة الرئيسية
│   │   │   └── perfumes/        # بطاقات وشبكات وقوائم تصفية العطور
│   │   ├── context/             # سياق إدارة الحالة العامة (AuthContext)
│   │   ├── hooks/               # خطافات مخصصة (useAuth, usePerfumes)
│   │   ├── pages/               # صفحات التطبيق العامة والإدارية
│   │   │   └── admin/           # صفحات لوحة التحكم
│   │   ├── styles/              # ملفات CSS والمتغيرات التصميمية
│   │   └── utils/               # دوال مساعدة وثوابت عامة
│   ├── .env.example             # نموذج المتغيرات البيئية للعميل
│   ├── package.json             # حزم وتبعية الواجهة
│   ├── vercel.json              # إعدادات النشر على منصة Vercel
│   └── vite.config.js           # إعدادات Vite
│
├── server/                      # الخادم الخلفي (Backend Node/Express)
│   ├── src/
│   │   ├── config/              # إعدادات قاعدة البيانات والمتغيرات
│   │   ├── controllers/         # معالجات الطلبات ومنطق العمل (Controllers)
│   │   ├── middleware/          # وسطاء المصادقة والتحقق ورفع الصور
│   │   ├── models/              # نماذج البيانات (Mongoose Schemas)
│   │   ├── routes/              # مسارات الـ API
│   │   ├── utils/               # سكريبت البيانات الأولية (seedData.js)
│   │   └── index.js             # نقطة الانطلاق الرئيسية للخادم
│   ├── uploads/                 # مجلد حفظ الصور المرفوعة محلياً (.gitkeep)
│   ├── .env.example             # نموذج المتغيرات البيئية للخادم
│   └── package.json             # حزم وتبعية الخادم
│
├── .gitignore                   # ملف استبعاد الملفات غير الضرورية من Git
└── README.md                    # التوثيق الشامل للمشروع
```

---

## 🚀 التشغيل المحلي (Getting Started)

### 📋 المتطلبات المسبقة
تأكد من توفر الأدوات التالية على جهازك:
- [Node.js](https://nodejs.org/) (الإصدار 18 أو أحدث)
- [Git](https://git-scm.com/)
- خادم [MongoDB](https://www.mongodb.com/) (محلي أو حساب مجاني على [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

### 1️⃣ استنساخ المشروع (Clone Repository)
```bash
git clone https://github.com/MohsenAlJubairi/PerfumesShopSystem.git
cd PerfumesShopSystem
```

---

### 2️⃣ تثبيت الحزم (Install Dependencies)

#### تثبيت حزم الخادم (Server):
```bash
cd server
npm install
```

#### تثبيت حزم الواجهة (Client):
```bash
cd ../client
npm install
```

---

## ⚙️ إعداد المتغيرات البيئية (Environment Variables)

### أ. إعداد الخادم (`server/.env`):
قم بإنشاء ملف `.env` داخل مجلد `server` بناءً على ملف `.env.example`:

```env
# المنفذ
PORT=5000

# رابط قاعدة البيانات (محلي أو سحابي Atlas)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/perfumesShop?retryWrites=true&w=majority

# مفتاح التشفير لجلسات المشرف (JWT)
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# رابط الواجهة المصرح له بالاتصال (CORS)
CLIENT_URL=*

# (اختياري) إعدادات Cloudinary لاستضافة الصور سحابياً
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### ب. إعداد الواجهة (`client/.env`):
قم بإنشاء ملف `.env` داخل مجلد `client` بناءً على ملف `.env.example`:

```env
# رابط الـ API (في بيئة التطوير المحلية)
VITE_API_URL=http://localhost:5000/api
```

---

### 3️⃣ تغذية قاعدة البيانات بالبيانات الافتراضية (Database Seeding)

لتعبئة قاعدة البيانات تلقائياً ببيانات أولية تجريبية فاخرة (عطور، تصنيفات، ماركات، وحساب المشرف):

```bash
cd server
npm run seed
```

---

### 4️⃣ تشغيل المشروع (Run Development Servers)

#### تشغيل الخادم الخلفي (Terminal 1):
```bash
cd server
npm run dev
# سيعمل الخادم على: http://localhost:5000
```

#### تشغيل الواجهة الأمامية (Terminal 2):
```bash
cd client
npm run dev
# ستعمل الواجهة على: http://localhost:3000
```

---

## 🔐 بيانات الدخول الافتراضية (Default Credentials)

بعد تنفيذ أمر التغذية (`npm run seed`)، يمكنك الدخول إلى لوحة التحكم عبر الرابط: `http://localhost:3000/login` باستخدام البيانات التالية:

| الحقل | القيمة الافتراضية |
|---|---|
| **اسم المستخدم (Username)** | `admin` |
| **كلمة المرور (Password)** | `admin123` |
| **الرتبة (Role)** | `superadmin` |

---

## 📡 نقاط النهاية للـ API (Endpoints Overview)

| الطريقة | المسار (Route) | الوصف | الصلاحية |
|---|---|---|---|
| `GET` | `/api/health` | فحص حالة عمل الخادم | عام |
| `GET` | `/api/perfumes` | جلب قائمة العطور مع التصفية والبحث | عام |
| `GET` | `/api/perfumes/:slug` | جلب تفاصيل عطر محدد بواسطة الـ Slug | عام |
| `POST` | `/api/perfumes` | إضافة عطر جديد | مشرف فقط 🔒 |
| `PUT` | `/api/perfumes/:id` | تحديث بيانات عطر | مشرف فقط 🔒 |
| `DELETE` | `/api/perfumes/:id` | حذف عطر | مشرف فقط 🔒 |
| `GET` | `/api/categories` | جلب قائمة الفئات والتصنيفات | عام |
| `POST` | `/api/categories` | إضافة فئة جديدة | مشرف فقط 🔒 |
| `GET` | `/api/brands` | جلب جميع العلامات التجارية | عام |
| `POST` | `/api/brands` | إضافة ماركة جديدة | مشرف فقط 🔒 |
| `POST` | `/api/auth/login` | تسجيل دخول المشرف واستلام التوكن | عام |
| `GET` | `/api/auth/me` | التحقق من جلسة المشرف الحالية | مشرف فقط 🔒 |
| `POST` | `/api/contact` | إرسال رسالة استفسار جديدة | عام |
| `GET` | `/api/contact` | استعراض كافة رسائل الزوار | مشرف فقط 🔒 |
| `POST` | `/api/upload` | رفع الصور (سحابي أو محلي) | مشرف فقط 🔒 |

---

## 🌐 دليل النشر السحابي (Deployment Guide)

### 1. استضافة قاعدة البيانات (MongoDB Atlas):
1. أنشئ حساباً مجانياً على [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. أنشئ عنقوداً (Cluster) وقاعدة بيانات جديدة.
3. أنشئ مستخدم قاعدة بيانات (Database User) وانسخ رابط الاتصال `MONGODB_URI`.
4. أضف `0.0.0.0/0` في Network Access للسماح باتصال الخادم السحابي.

### 2. نشر الخادم الخلفي (Render):
1. أنشئ **Web Service** جديد على [Render](https://render.com/).
2. اربط مستودع GitHub واختر المجلد الجذر: `server`.
3. حدد إعدادات البناء والتشغيل:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. أضف المتغيرات البيئية من ملف `server/.env.example` في تبويب **Environment**.

### 3. نشر الواجهة الأمامية (Vercel):
1. أنشئ مشروعاً جديداً على [Vercel](https://vercel.com/) واربط نفس المستودع.
2. حدد المجلد الجذر: `client`.
3. اضبط إعدادات البناء:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. أضف المتغير البيئي:
   - `VITE_API_URL` = `https://<your-render-app>.onrender.com/api`
5. اضغط **Deploy**. يتكفل ملف `client/vercel.json` بتنظيم توجيه مسارات الـ SPA بسلاسة.

---

## 🤝 المساهمة (Contributing)

المساهمات مرحب بها دائماً! إذا كانت لديك أفكار لتطوير النظام أو إضافة مميزات جديدة:
1. قم بعمل **Fork** للمشروع.
2. أنشئ فرعاً لميزتك (`git checkout -b feature/AmazingFeature`).
3. احفظ التعديلات (`git commit -m 'feat: Add some AmazingFeature'`).
4. ادفع الفرع إلى GitHub (`git push origin feature/AmazingFeature`).
5. افتح **Pull Request**.

---

## 📄 الترخيص (License)

هذا المشروع مرخص تحت رخصة **MIT**. راجع ملف حقوق الملكية الفكرية لمزيد من التفاصيل.

---

<div align="center">

**تم التطوير بعناية فائقة لصالح الجبيري للعطور 🌸**

صُنع بكل فخر بواسطة [محسن الجبيري](https://github.com/MohsenAlJubairi)

</div>
