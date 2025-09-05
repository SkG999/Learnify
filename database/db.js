import mongoose from "mongoose";
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected successfully -> 🟢 MongoDB 🧭 Compass");
  } catch (err) {
    console.error("Database connection failed:", err);
  }
};
export default connectDb;
