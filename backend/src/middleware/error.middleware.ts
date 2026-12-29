import {
  ErrorRequestHandler,
} from "express";

import multer from "multer";
import { AppError } from "../utils/app-error.js";
import { env } from "../config/env.js";
import { ZodError } from "zod";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  let statusCode = 500;
  let message = "An unexpected error occurred.";

    if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof ZodError) {
    statusCode = 400;

    message = error.issues
      .map((issue) => issue.message)
      .join(", ");
  } else if (error instanceof multer.MulterError) {
    statusCode = 400;

      if (error.code === "LIMIT_FILE_SIZE") {
      statusCode = 413;
      message = "The uploaded file exceeds the allowed size limit.";
    } else if (error.code === "LIMIT_FILE_COUNT") {
      message = "Too many files were uploaded.";
    } else if (error.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Unexpected upload field. Check the field name expected by this endpoint.";
    } else {
      message = "There was a problem uploading your file.";
    }
  }

  if (env.NODE_ENV !== "production") {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.NODE_ENV === "development" && {
      stack: error instanceof Error ? error.stack : undefined,
    }),
  });
};