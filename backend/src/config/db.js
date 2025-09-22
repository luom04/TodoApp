import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // thoát kết nối dB nếu có lỗi(1) thất bại (0) thành công
    process.exit(1);
  }
};
