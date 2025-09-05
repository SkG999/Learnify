import express from "express";
import dotenv from "dotenv";
import connectDb from "./database/db.js";
//importing routes
import userRoutes from "./routes/user.js";
import courseRoutes from "./routes/Courses.js";
import adminRoutes from "./routes/Admin.js";
import Razorpay from "razorpay";
import cors from "cors";
dotenv.config();
export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
const app = express();
//using middleware
app.use(express.json());
app.use(cors());

app.use(express.urlencoded({ extended: true }));
const port = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("Hello World");
});
app.use("/uploads", express.static("uploads"));

app.use("/api", userRoutes);
app.use("/api", courseRoutes);
app.use("/api", adminRoutes);

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
  connectDb();

});