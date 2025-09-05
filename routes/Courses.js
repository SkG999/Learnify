import express from "express";
import {
  checkOut,
  fetchLecture,
  fetchLectures,
  getAllCourses,
  getMyCourses,
  getSingleCourse,
  paymentVerification,
} from "../controller/Courses.js";
import { isAuth } from "../middlewares/isAuth.js";

const router = express.Router();
router.get("/courses/all", getAllCourses);
router.get("/course/:id", getSingleCourse);
router.get("/lectures/:id", isAuth, fetchLectures);
router.get("/lecture/:id", isAuth, fetchLecture);

router.get("/mycourses", isAuth, getMyCourses);
router.post("/course/checkOut/:id", isAuth, checkOut);
router.post("/verification/:id", isAuth, paymentVerification);
export default router;
