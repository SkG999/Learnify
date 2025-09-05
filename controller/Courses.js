/*import { instance } from "../index.js";
import trycatch from "../middlewares/trycatch.js";
import { Courses } from "../models/Courses.js";
import { Lecture } from "../models/Lecture.js";
import { User } from "../models/User.js";
import crypto from "crypto";
import { isAuth } from "./../middlewares/isAuth.js";
import { Payment } from "../models/Payment.js";
export const getAllCourses = trycatch(async (req, res) => {
  const courses = await Courses.find();
  res.json({
    courses,
  });
});

export const getSingleCourse = trycatch(async (req, res) => {
  const course = await Courses.findById(req.params.id);
  res.json({
    course,
  });
});

export const fetchLectures = trycatch(async (req, res) => {
  const lectures = await Lecture.find({ course: req.params.id });
  const user = await User.findById(req.user._id);
  if (user.role === "admin") {
    return res.status(200).json({
      lectures,
    });
  }
  if ((!user.subscription, includes(req.params.id)))
    // ye case chack kar rha hai ki user ke subscription me course id hai ya nahi
    return res.status(403).json({
      message: "You are not subscribed to this course",
    });
  res.status(200).json({
    lectures,
  });
});

export const fetchLecture = trycatch(async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);
  const user = await User.findById(req.user._id);
  if (user.role === "admin") {
    return res.status(200).json({
      lecture,
    });
  }
  if ((!user.subscription, includes(req.params.id)))
    // ye case chack kar rha hai ki user ke subscription me course id hai ya nahi
    return res.status(403).json({
      message: "You are not subscribed to this course",
    });
  res.status(200).json({
    lecture,
  });
});

export const getMyCourses = trycatch(async (req, res) => {
  const courses = await Courses.find({ _id: req.user.subscription });
  res.json({
    courses,
  });
});

export const checkOut = trycatch(async (req, res) => {
  const user = await User.findById(req.user._id);
  const course = await Courses.findById(req.params.id);
  // Agar user ne phle se hi is id se subscribe kiya hua hai is id se
  if (user.subscription.includes(req.params.id)) {
    return res.status(400).json({
      message: "You are already subscribed to this course",
    });
  }
  const options = {
    amount: Number(course.price * 100),
    currency: "INR",
  };
  const order = await instance.orders.create(options);
  res.status(201).json({
    order,
    course,
  });
});

export const paymentVerification = trycatch(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");
  const isAuthentic = expectedSignature === razorpay_signature;
  if (isAuthentic) {
    await Payment.create({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });
    const user = await User.findById(req.user._id);
    const course = await Courses.findById(req.params.id);
    user.subscription.push(course._id);
    await user.save();
    res.status(200).json({
      message: "Course purchased Successfully",
      course,
    });
  } else {
    return res.status(200).json({
      message: "Transaction Failled !",
    });
  }
});
*/
import { instance } from "../index.js";
//import TryCatch from "../middlewares/TryCatch.js";
import trycatch from "../middlewares/trycatch.js";
import { Courses } from "../models/Courses.js";
import { Lecture } from "../models/Lecture.js";
import { User } from "../models/User.js";
import crypto from "crypto";
import { Payment } from "../models/Payment.js";
//import { Progress } from "../models/Progress.js";

export const getAllCourses = trycatch(async (req, res) => {
  const courses = await Courses.find();
  res.json({
    courses,
  });
});

export const getSingleCourse = trycatch(async (req, res) => {
  const course = await Courses.findById(req.params.id);

  res.json({
    course,
  });
});

export const fetchLectures = trycatch(async (req, res) => {
  const lectures = await Lecture.find({ course: req.params.id });

  const user = await User.findById(req.user._id);

  if (user.role === "admin") {
    return res.json({ lectures });
  }

  if (!user.subscription.includes(req.params.id))
    return res.status(400).json({
      message: "You have not subscribed to this course",
    });

  res.json({ lectures });
});

export const fetchLecture = trycatch(async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);

  const user = await User.findById(req.user._id);

  if (user.role === "admin") {
    return res.json({ lecture });
  }

  if (!user.subscription.includes(lecture.course))
    return res.status(400).json({
      message: "You have not subscribed to this course",
    });

  res.json({ lecture });
});

export const getMyCourses = trycatch(async (req, res) => {
  const courses = await Courses.find({ _id: req.user.subscription });

  res.json({
    courses,
  });
});

export const checkOut = trycatch(async (req, res) => {
  const user = await User.findById(req.user._id);

  const course = await Courses.findById(req.params.id);

  if (user.subscription.includes(course._id)) {
    return res.status(400).json({
      message: "You already have this course",
    });
  }

  const options = {
    amount: Number(course.price * 100),
    currency: "INR",
  };

  const order = await instance.orders.create(options);

  res.status(201).json({
    order,
    course,
  });
});

export const paymentVerification = trycatch(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    await Payment.create({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    const user = await User.findById(req.user._id);

    const course = await Courses.findById(req.params.id);

    user.subscription.push(course._id);

   /* await Progress.create({
      course: course._id,
      completedLectures: [],
      user: req.user._id,
    });*/

    await user.save();

    res.status(200).json({
      message: "Course Purchased Successfully",
    });
  } else {
    return res.status(400).json({
      message: "Payment Failed",
    });
  }
});