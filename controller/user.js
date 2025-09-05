import { User } from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendMail from "../middlewares/sendMail.js";
import trycatch from "../middlewares/trycatch.js";

//import { findOne } from '../models/user.js';
const register = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    user = {
      email,
      name,
      password: hashPassword,
      originalPassword: password, // Store the original password for OTP verification
    };
    const otp = Math.floor(100000 + Math.random() * 1000000);
    const activationToken = jwt.sign(
      {
        user,
        otp,
      },
      process.env.ACTIVATION_SECRET,
      {
        expiresIn: "15d",
      }
    );
    const data = {
      name,
      otp,
    };
    await sendMail(email, "Learnify", data); //middleware to send email
    res.status(201).json({
      message: "User registered successfully, please check your email for OTP",
      activationToken,
    });
    //now save the user in the database
    //await user.save();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export default register;

export const verifyUser = trycatch(async (req, res) => {
  const { otp, activationToken } = req.body;
  const verify = jwt.verify(activationToken, process.env.ACTIVATION_SECRET);
  if (!verify) {
    return res
      .status(400)
      .json({ message: "Invalid or expired activation token" });
  }
  if (verify.otp != otp) {
    return res.status(400).json({ message: "Wrong Otp" });
  }
  await User.create({
    name: verify.user.name,
    email: verify.user.email,
    password: verify.user.password,
   // originalPassword: verify.user.originalPassword, // Store the original password
  });
  res.json({
    message: "User registered",
  });
});
export const login = trycatch(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const user = await User.findOne({ email });
  if (!user) {
    return res
      .status(400)
      .json({ message: "User does not exist so Register first !" });
  }
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    return res.status(400).json({ message: "Wrong password !" });
  }
  const token = await jwt.sign({ _id: user._id }, process.env.JWT_SEC, {
    expiresIn: "15d",
  });
  res.status(200).json({
    message: `User logged in successfully Welcome back ${user.name}`,
    token,
    user: {
      name: user.name,
      email: user.email,
      _id: user._id,
    },
  });
});

export const myProfile = trycatch(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ user });
});
