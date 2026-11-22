// إعدادات الاتصال بقاعدة البيانات MongoDB
import mongoose from 'mongoose';
import env from './env.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.MONGODB_URI);
    console.log(`✅ تم الاتصال بقاعدة البيانات: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ خطأ في الاتصال بقاعدة البيانات: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
