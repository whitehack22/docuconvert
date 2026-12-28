
export type PageSize = "A4" | "A3" | "LETTER" | "LEGAL";

export type PageOrientation = "portrait" | "landscape";

export interface ConversionOptions {
  pageSize: PageSize;
  orientation: PageOrientation;
}

export interface ConverterError {
  message: string;
}
