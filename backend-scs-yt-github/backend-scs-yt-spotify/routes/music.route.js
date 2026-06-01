import { Router } from "express";
import multer from "multer";
import {
  createMusic,
  getAllMusics,
  getMusic,
} from "../controllers/music.controller.js";
import { authArtist, authUser } from "../middlewares/auth.middleware.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/create-music", authArtist, upload.single("music"), createMusic);
// router.get("/all-music", authArtist, getMusic);
router.get("/all-musics", authUser, getAllMusics);

export default router;
