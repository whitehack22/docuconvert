import { z } from "zod";

export const imageToPdfSchema = z.object({
  orientation: z
    .enum(["portrait", "landscape"])
    .default("portrait"),

  pageSize: z
    .enum(["A4", "A3", "LETTER", "LEGAL"])
    .default("A4"),
});

export type ImageToPdfInput = z.infer<
  typeof imageToPdfSchema
>;