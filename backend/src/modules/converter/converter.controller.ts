import {
  Request,
  Response,
  NextFunction,
} from "express";

import { convertImagesToPdf } from "./converter.service.js";

import {
  imageToPdfSchema,
} from "./converter.validation.js";

import { AppError } from "../../utils/app-error.js";

import type {
  UploadedImage,
} from "./converter.types.js";

export async function imageToPdfController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const files = req.files as Express.Multer.File[] | undefined;

    if (!files || files.length === 0) {
      throw new AppError(
        "Please upload at least one image.",
        400,
      );
    }

    // Validate conversion settings.
    const options = imageToPdfSchema.parse(req.body);

    // Map Multer files to our application types.
    const images: UploadedImage[] = files.map((file) => ({
      buffer: file.buffer,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
    }));

    // Convert uploaded images into a PDF.
    const pdfBuffer = await convertImagesToPdf(
      images,
      options,
    );

    // Return the generated PDF.
    res.setHeader(
      "Content-Type",
      "application/pdf",
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="docuconvert-output.pdf"',
    );

    res.setHeader(
      "Content-Length",
      pdfBuffer.length,
    );

    res.status(200).send(pdfBuffer);
  } catch (error) {
    next(error);
  }
}