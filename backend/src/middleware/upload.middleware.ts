import multer from "multer";
import { AppError } from "../utils/app-error.js";

const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB per image
    files: 20,
    fields: 5,
  },

  fileFilter: (_req, file, callback) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(
        new AppError(
          "Unsupported image format. Please upload JPG, PNG or WebP.",
          400,
        ),
      );
    }

    callback(null, true);
  },
});

export default upload;