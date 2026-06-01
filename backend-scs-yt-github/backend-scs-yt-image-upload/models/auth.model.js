import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const authSchema = new Schema({
  username: String,
  email: {
    type: String,
    unique: true,
  },
  password: String,
});

const AuthModel = model("auth", authSchema);
export default AuthModel;
