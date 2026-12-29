
import { Router } from "express";

import pdfUpload from "../../middleware/pdf-upload.middleware.js";
import { pdfToImageController } from "./pdf-to-image.controller.js";

const router: Router = Router();

router.post(
  "/pdf-to-image",
  pdfUpload.single("pdf"),
  pdfToImageController,
);

export default router;
