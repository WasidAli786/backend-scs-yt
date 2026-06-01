import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const albumSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  musics: [
    {
      type: Schema.Types.ObjectId,
      ref: "music",
      required: true,
    },
  ],
  artist: {
    type: Schema.Types.ObjectId,
    ref: "auth",
    required: true,
  },
});

const AlbumModel = model("album", albumSchema);
export default AlbumModel;
