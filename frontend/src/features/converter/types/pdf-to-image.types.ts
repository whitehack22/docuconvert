export type ImageFormat = "png" | "jpeg";

export type ImageResolution =
  | "standard"
  | "high"
  | "very-high";

export interface PdfToImageOptions {
  format: ImageFormat;
  resolution: ImageResolution;
}