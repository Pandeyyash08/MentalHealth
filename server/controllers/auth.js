import User from "../models/User.js";
import { sendOTPEmail } from "../utils/mailer.js";
import jwt from "jsonwebtoken";
/* ================= REQUEST OTP ================= */
export const requestOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // 1️⃣ Find user by email
    let user = await User.findOne({ where: { email } });

    // 2️⃣ Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 3️⃣ If user does NOT exist → create new user
    if (!user) {
      user = await User.create({
        email,
        otp,
        isVerified: false,
      });
    } else {
      // 4️⃣ If user exists → update OTP
      user.otp = otp;
      await user.save();
    }

    // 5️⃣ Send OTP email
    await sendOTPEmail(email, otp);

    res.status(200).json({
      message: "OTP sent successfully. Check your inbox.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send OTP. Try again later." });
  }
};

/* ================= VERIFY OTP ================= */
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user || user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.otp = null;
    user.isVerified = true;
    await user.save();

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};
