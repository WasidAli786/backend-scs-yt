import { Router } from "express";
import {
  createAlbum,
  getAllAlbums,
  getAlbumById,
} from "../controllers/album.controller.js";
import { authArtist } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/create-album", authArtist, createAlbum);
router.get("/get-albums", authArtist, getAllAlbums);
router.get("/get-album/:albumId", authArtist, getAlbumById);

export default router;
