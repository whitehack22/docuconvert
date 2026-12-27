import PDFDocument from "pdfkit";
import sharp from "sharp";

import { AppError } from "../../utils/app-error.js";

import type {
  ConversionOptions,
  UploadedImage,
} from "./converter.types.js";

const MAX_TOTAL_UPLOAD_SIZE = 50 * 1024 * 1024;

const MAX_IMAGE_PIXELS = 40_000_000;

const MAX_IMAGE_DIMENSION = 12_000;

const SUPPORTED_FORMATS = ["jpeg", "png", "webp"];

async function processImage(
  image: UploadedImage,
): Promise<Buffer> {
  try {
    const metadata = await sharp(image.buffer, {
      limitInputPixels: MAX_IMAGE_PIXELS,
    }).metadata();

    // Validate actual image format.
    if (
      !metadata.format ||
      !SUPPORTED_FORMATS.includes(metadata.format)
    ) {
      throw new AppError(
        `Unsupported image format: ${image.originalName}`,
        400,
      );
    }

    // Validate image dimensions.
    if (
      !metadata.width ||
      !metadata.height ||
      metadata.width > MAX_IMAGE_DIMENSION ||
      metadata.height > MAX_IMAGE_DIMENSION
    ) {
      throw new AppError(
        `Invalid or excessively large image dimensions: ${image.originalName}`,
        400,
      );
    }

    // Reject animated or multi-page images.
    if (metadata.pages && metadata.pages > 1) {
      throw new AppError(
        `Animated or multi-page images are not supported: ${image.originalName}`,
        400,
      );
    }

    // Process and normalize the image.
    const processedImage = await sharp(image.buffer, {
      limitInputPixels: MAX_IMAGE_PIXELS,
    })
      .rotate()
      .flatten({ background: "#FFFFFF" })
      .jpeg({ quality: 90 })
      .toBuffer();

    return processedImage;

  } catch (error) {
    // Preserve errors that we intentionally generated.
    if (error instanceof AppError) {
      throw error;
    }

    // Translate Sharp decoding and processing errors.
    throw new AppError(
      `Unable to process "${image.originalName}". The image may be corrupted or invalid.`,
      400,
    );
  }
}

export async function convertImagesToPdf(
  images: UploadedImage[],
  options: ConversionOptions,
): Promise<Buffer> {
  if (images.length === 0) {
    throw new AppError(
      "Please upload at least one image.",
      400,
    );
  }

  const totalSize = images.reduce(
    (total, image) => total + image.size,
    0,
  );

  if (totalSize > MAX_TOTAL_UPLOAD_SIZE) {
    throw new AppError(
      "The combined upload size cannot exceed 50 MB.",
      413,
    );
  }

  const processedImages: Buffer[] = [];

    for (const image of images) {
    const processedImage = await processImage(image);

    processedImages.push(processedImage);
    }

  return generatePdf(processedImages, options);
}

function generatePdf(
  images: Buffer[],
  options: ConversionOptions,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: options.pageSize,
      layout: options.orientation,
      margin: 30,
      autoFirstPage: false,
      compress: true,
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });

    doc.on("error", (error: Error) => {
      reject(error);
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    try {
      for (const image of images) {
        doc.addPage();

        const margin = 30;

        const availableWidth =
          doc.page.width - margin * 2;

        const availableHeight =
          doc.page.height - margin * 2;

        doc.image(image, margin, margin, {
          fit: [availableWidth, availableHeight],
          align: "center",
          valign: "center",
        });
      }

      doc.end();
    } catch (error) {
      doc.destroy();
      reject(error);
    }
  });
}