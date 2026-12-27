import { Router } from "express";

import upload from "../../middleware/upload.middleware.js";

import {
  imageToPdfController,
} from "./converter.controller.js";

const router: Router = Router();

router.post(
  "/image-to-pdf",
  upload.array("images", 20),
  imageToPdfController,
);

export default router;