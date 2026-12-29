
export type ImageFormat = "png" | "jpeg";

export type ImageResolution =
  | "standard"
  | "high"
  | "very-high";

export interface PdfToImageOptions {
  format: ImageFormat;
  resolution: ImageResolution;
}

export interface UploadedPdf {
  buffer: Buffer;
  originalName: string;
  mimetype: string;
  size: number;
}
