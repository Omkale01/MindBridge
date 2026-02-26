import User from "../models/User.js";
import jwt from "jsonwebtoken";

const sendTokenResponse = (user, statusCode, res) => {
  const token = jwt.sign(
    { id: user._id }, // Payload — what we store inside the token
    process.env.JWT_SECRET,
    { expiresIn: "7d" }, // Token expires in 7 days
  );

  // HTTP-only cookie — JavaScript on the frontend CANNOT read this
  // This protects against XSS attacks where malicious scripts steal tokens
  res.cookie("mindbridge_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // HTTPS only in production
    sameSite: "strict", // Protects against CSRF attacks
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
  });

  res.status(statusCode).json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    // Create user — password gets hashed automatically via pre-save hook
    const user = await User.create({ name, email, password });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    // Find user — we need the password field which is excluded by default
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      // Same message for wrong email OR wrong password
      // Never tell attackers which one is wrong
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};

export const logout = (req, res) => {
  res.cookie("mindbridge_token", "", {
    httpOnly: true,
    expires: new Date(0), // Immediately expire the cookie
  });

  res.status(200).json({ success: true, message: "Logged out successfully" });
};

export const getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.status(200).json({ success: true, user });
};