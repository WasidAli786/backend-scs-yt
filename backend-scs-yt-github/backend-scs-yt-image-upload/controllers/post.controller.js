import jwt from "jsonwebtoken";
import AuthModel from "../models/auth.model.js";

export const createPost = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); //Check either the token is valid or invalid

    const user = await AuthModel.findOne({
      _id: decoded.id,
    });
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }

  res.send("Post created");
};
