import jwt from "jsonwebtoken";
import MusicModel from "../models/music.model.js";
import uploadFile from "../services/storage.service.js";

export const createMusic = async (req, res) => {
  const { title } = req.body;
  const file = req.file;

  const result = await uploadFile(file);
  const music = await MusicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Music created successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
};

export const getMusic = async (req, res) => {
  const allMusic = await MusicModel.find().populate("artist"); //Populate use to fetch relation data like if we create two model schema and make them relation with one another then through populate we can fetch data from two tables with single query but bts is uses multiple queries
  // const allMusic = await MusicModel.find() // it will fetch only single table data

  res.status(200).json({
    message: "Music fetched successfully",
    music: allMusic,
  });
};

export const getAllMusics = async (req, res) => {
  const musics = await MusicModel.find()
    .limit(20)
    .populate("artist", "username email role");

  res.status(200).json({
    message: "Music fetched successfully",
    musics,
  });
};
