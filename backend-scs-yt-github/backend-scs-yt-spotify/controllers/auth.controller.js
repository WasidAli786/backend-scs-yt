import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import AuthModel from "../models/auth.model.js";

export const register = async (req, res) => {
  const { username, email, password, role } = req.body;

  const userExist = await AuthModel.findOne({
    $or: [{ username }, { email }],
  });

  if (userExist) {
    return res.status(409).json({ message: "User already registered" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);

  const user = await AuthModel.create({
    username,
    email,
    password: hashPassword,
    role,
  });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
  );
  res.cookie("token", token);

  res.status(201).json({
    message: "User created successfully",
    user,
  });
};

export const login = async (req, res) => {
  const { username, email, password } = req.body;

  const user = await AuthModel.findOne({
    $or: [{ username }, { email }],
  });

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User login successfully",
    user,
  });
};

export const logout = async (req, res) => {
  res.clearCookie("token");

  res.status(200).json({ message: "User logout successfully" });
};
