import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const postScheme = new Schema({
  image: String,
  caption: String,
});

const PostModel = model("post", postScheme);
export default PostModel;
