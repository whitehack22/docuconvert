import { z } from "zod";

export const pdfToImageSchema = z.object({
  format: z.enum(["png", "jpeg"]).default("png"),

  resolution: z
    .enum(["standard", "high", "very-high"])
    .default("standard"),
});

export type PdfToImageInput = z.infer<
  typeof pdfToImageSchema
>;
