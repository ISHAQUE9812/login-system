// lib/auth.js
import User from "@/models/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export const generateToken = (user) => {
  return jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const handleSignup = async ({ username, email, password }) => {
  if (!username || !email || !password) {
    return { error: "All fields are required", status: 400 };
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return { error: "Email already exists", status: 409 };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  const token = generateToken(newUser);
  return { message: "Signup successful", token };
};
