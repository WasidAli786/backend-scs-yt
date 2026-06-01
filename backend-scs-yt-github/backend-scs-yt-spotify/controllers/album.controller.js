import jwt from "jsonwebtoken";
import AlbumModel from "../models/album.model.js";

export const createAlbum = async (req, res) => {
  const { title, musics } = req.body;

  const album = await AlbumModel.create({
    title,
    musics: musics,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Album created successfully",
    album: {
      id: album._id,
      title: album.title,
      musics: album.musics,
      artist: album.artist,
    },
  });
};

export const getAllAlbums = async (req, res) => {
  const albums = await AlbumModel.find()
    .select("title, artist")
    .populate("artist");

  res.status(200).json({
    message: "Albums fetched successfully",
    albums,
  });
};

export const getAlbumById = async (req, res) => {
  const { albumId } = req.params;

  const album = await AlbumModel.findById(albumId)
    .populate("artist", "username email")
    .populate("musics");

  res.status(200).json({
    message: "Album fetched successfully",
    album,
  });
};
