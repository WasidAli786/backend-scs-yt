import { Router } from "express";
import authRouter from "./auth.route.js";
import musicRouter from "./music.route.js";
import albumRouter from "./album.route.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/music", musicRouter);
router.use("/album", albumRouter);

export default router;
