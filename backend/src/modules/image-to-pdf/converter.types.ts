export type PageOrientation = "portrait" | "landscape";

export type PageSize = "A4" | "A3" | "LETTER" | "LEGAL";

export interface ConversionOptions {
  orientation: PageOrientation;
  pageSize: PageSize;
}

export interface UploadedImage {
  buffer: Buffer;
  originalName: string;
  mimetype: string;
  size: number;
}