import jwt from "jsonwebtoken";
import AuthModel from "../models/auth.model.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  const userExist = await AuthModel.findOne({ email });
  if (userExist) {
    return res.status(409).json({ message: "User already registered" });
  }

  const user = await AuthModel.create({
    username,
    email,
    password,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token); //Directly set the token in cookie header instead of sending client

  res.status(201).json({
    message: "User registered successfully",
    user,
  });
};
