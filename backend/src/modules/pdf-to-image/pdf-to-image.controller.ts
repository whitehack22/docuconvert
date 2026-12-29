
import type { Request, Response, NextFunction } from "express";

import { AppError } from "../../utils/app-error.js";

import { pdfToImageSchema } from "./pdf-to-image.validation.js";
import { convertPdfToImages } from "./pdf-to-image.service.js";

export async function pdfToImageController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const file = req.file;

    if (!file) {
      throw new AppError("Please upload a PDF file.", 400);
    }

    const options = pdfToImageSchema.parse(req.body);

    const uploadedPdf = {
      buffer: file.buffer,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
    };

    const zipBuffer = await convertPdfToImages(
      uploadedPdf,
      options,
    );

    res.setHeader("Content-Type", "application/zip");

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="docuconvert-images.zip"',
    );

    res.setHeader("Content-Length", zipBuffer.length);

    res.status(200).send(zipBuffer);
  } catch (error) {
    next(error);
  }
}
