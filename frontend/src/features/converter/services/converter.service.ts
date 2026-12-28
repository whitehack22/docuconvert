
import { API_BASE_URL } from "../../../services/api";
import type { ConversionOptions } from "../types/converter.types";

export async function convertImagesToPdf(
  images: File[],
  options: ConversionOptions,
): Promise<Blob> {
  const formData = new FormData();

  // Append every selected image using the same field name.
  images.forEach((image) => {
    formData.append("images", image);
  });

  formData.append("pageSize", options.pageSize);
  formData.append("orientation", options.orientation);

  const response = await fetch(
    `${API_BASE_URL}/converter/image-to-pdf`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    let message = "Unable to convert your images. Please try again.";

    try {
      const errorData: unknown = await response.json();

      if (
        typeof errorData === "object" &&
        errorData !== null &&
        "message" in errorData &&
        typeof errorData.message === "string"
      ) {
        message = errorData.message;
      }
    } catch {
      // Keep the default message if the response isn't JSON.
    }

    throw new Error(message);
  }

  return response.blob();
}
