import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const musicSchema = new Schema({
  uri: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: Schema.Types.ObjectId,
    ref: "auth",
    required: true,
  },
});

const MusicModel = model("music", musicSchema);
export default MusicModel;
