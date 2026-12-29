import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import sharp from "sharp";
import { zipSync } from "fflate";

import { AppError } from "../../utils/app-error.js";

import type {
  PdfToImageOptions,
  UploadedPdf,
} from "./pdf-to-image.types.js";

const MAX_PDF_PAGES = 50;
const MAX_IMAGE_DIMENSION = 6000;
const MAX_TOTAL_PIXELS = 100_000_000;

const RESOLUTION_SCALES = {
  standard: 1,
  high: 1.5,
  "very-high": 2,
} as const;

function getSafeFilename(filename: string): string {
  return filename
    .replace(/\.pdf$/i, "")
    .replace(/[^a-zA-Z0-9-_]/g, "_")
    .slice(0, 80) || "document";
}

async function renderPdfPages(
  pdf: UploadedPdf,
  options: PdfToImageOptions,
): Promise<Buffer> {
  if (pdf.buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
    throw new AppError(
      "The uploaded file does not contain a valid PDF signature.",
      400,
    );
  }

  const scale = RESOLUTION_SCALES[options.resolution];

  const loadingTask = getDocument({
    data: new Uint8Array(pdf.buffer),
    useSystemFonts: true,
  });

  let pdfDocument: Awaited<typeof loadingTask.promise> | undefined;

  try {
    pdfDocument = await loadingTask.promise;

    if (pdfDocument.numPages < 1) {
      throw new AppError("The PDF contains no pages.", 400);
    }

    if (pdfDocument.numPages > MAX_PDF_PAGES) {
      throw new AppError(
        `This PDF contains ${pdfDocument.numPages} pages. The maximum supported is ${MAX_PDF_PAGES}.`,
        400,
      );
    }

    const archiveFiles: Record<string, Uint8Array> = {};
    let totalPixels = 0;

    const documentName = getSafeFilename(pdf.originalName);

    for (
      let pageNumber = 1;
      pageNumber <= pdfDocument.numPages;
      pageNumber++
    ) {
      const page = await pdfDocument.getPage(pageNumber);

      const viewport = page.getViewport({ scale });

      const width = Math.ceil(viewport.width);
      const height = Math.ceil(viewport.height);

      if (
        width < 1 ||
        height < 1 ||
        width > MAX_IMAGE_DIMENSION ||
        height > MAX_IMAGE_DIMENSION
      ) {
        throw new AppError(
          `Page ${pageNumber} exceeds the supported image dimensions.`,
          400,
        );
      }

      const pagePixels = width * height;
      totalPixels += pagePixels;

      if (totalPixels > MAX_TOTAL_PIXELS) {
        throw new AppError(
          "The PDF is too large to render at the selected resolution. Try a lower resolution or a smaller PDF.",
          400,
        );
      }

      const canvas = createCanvas(width, height);
      const context = canvas.getContext("2d");

      await page.render({
        canvas: canvas as unknown as HTMLCanvasElement,
        canvasContext:
          context as unknown as CanvasRenderingContext2D,
        viewport,
      }).promise;

      // First encode the rendered canvas as PNG.
      const renderedPng = canvas.toBuffer("image/png");

      // Use Sharp to produce the requested output format.
      const imagePipeline = sharp(renderedPng).flatten({
        background: "#FFFFFF",
      });

      const imageBuffer =
        options.format === "jpeg"
          ? await imagePipeline
              .jpeg({ quality: 90 })
              .toBuffer()
          : await imagePipeline
              .png()
              .toBuffer();

      const extension = options.format === "jpeg" ? "jpg" : "png";

      const filename =
        `${documentName}-page-${String(pageNumber).padStart(3, "0")}.${extension}`;

      archiveFiles[filename] = new Uint8Array(imageBuffer);

      page.cleanup();
      canvas.width = 0;
      canvas.height = 0;
    }

    const zipBuffer = zipSync(archiveFiles, {
      level: 6,
    });

    return Buffer.from(zipBuffer);
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      `Unable to convert "${pdf.originalName}". The PDF may be corrupted, encrypted, or unsupported.`,
      400,
    );
  } finally {
    if (pdfDocument) {
      await loadingTask.destroy();
    }
  }
}

export async function convertPdfToImages(
  pdf: UploadedPdf,
  options: PdfToImageOptions,
): Promise<Buffer> {
  return renderPdfPages(pdf, options);
}
