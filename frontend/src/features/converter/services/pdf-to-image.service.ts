import { API_BASE_URL } from "../../../services/api";

import type { PdfToImageOptions } from "../types/pdf-to-image.types";

export async function convertPdfToImages(
  pdf: File,
  options: PdfToImageOptions,
): Promise<Blob> {
  const formData = new FormData();

  formData.append("pdf", pdf);
  formData.append("format", options.format);
  formData.append("resolution", options.resolution);

  const response = await fetch(
    `${API_BASE_URL}/converter/pdf-to-image`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    let message = "Failed to convert PDF to images.";

    try {
      const errorData = await response.json();

      if (errorData.message) {
        message = errorData.message;
      }
    } catch {
      // Keep the default error message.
    }

    throw new Error(message);
  }

  return response.blob();
}