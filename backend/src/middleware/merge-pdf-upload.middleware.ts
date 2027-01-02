import multer from "multer";
import { AppError } from "../utils/app-error.js";

const mergePdfUpload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 20,
    fields: 0,
  },

  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== "application/pdf") {
      return callback(
        new AppError(
          `The file "${file.originalname}" is not a PDF.`,
          400,
        ),
      );
    }

    callback(null, true);
  },
});

export default mergePdfUpload;