
import multer from "multer";
import { AppError } from "../utils/app-error.js";

const pdfUpload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB
    files: 1,
    fields: 2,
  },

  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== "application/pdf") {
      return callback(
        new AppError("Please upload a PDF file.", 400),
      );
    }

    callback(null, true);
  },
});

export default pdfUpload;
