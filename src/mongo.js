import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export async function connectDB() {
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB conectado:', process.env.MONGO_URI.split('?')[0]);
  } catch (error) {
  console.error('❌ Error REAL MongoDB:');
  console.error(error.message);
  process.exit(1);
}
}

export default connectDB;
