
import { useState } from "react";
import { Download, FileImage, LoaderCircle, RefreshCw } from "lucide-react";

import ImageUploader from "../components/ImageUploader";
import ImagePreview from "../components/ImagePreview";
import ConversionSettings from "../components/ConversionSettings";

import { convertImagesToPdf } from "../services/converter.service";

import type { ConversionOptions } from "../types/converter.types";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_TOTAL_SIZE = 50 * 1024 * 1024;
const MAX_FILES = 20;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

function ImageToPdfPage() {
  const [images, setImages] = useState<File[]>([]);

  const [options, setOptions] = useState<ConversionOptions>({
    pageSize: "A4",
    orientation: "portrait",
  });

  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleFilesSelected(selectedFiles: File[]) {
    setError("");
    setSuccess("");

    const validFiles: File[] = [];
    const validationErrors: string[] = [];

    for (const file of selectedFiles) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        validationErrors.push(
          `${file.name}: Only JPG, PNG and WebP images are supported.`,
        );
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        validationErrors.push(
          `${file.name}: The maximum file size is 10 MB.`,
        );
        continue;
      }

      validFiles.push(file);
    }

    const availableSlots = MAX_FILES - images.length;
    const filesToAdd = validFiles.slice(0, availableSlots);

    if (validFiles.length > availableSlots) {
      validationErrors.push(
        `You can upload a maximum of ${MAX_FILES} images.`,
      );
    }

    const currentSize = images.reduce(
      (total, file) => total + file.size,
      0,
    );

    const newSize = filesToAdd.reduce(
      (total, file) => total + file.size,
      0,
    );

    if (currentSize + newSize > MAX_TOTAL_SIZE) {
      validationErrors.push(
        "The combined image size cannot exceed 50 MB.",
      );
    } else {
      setImages((currentImages) => [
        ...currentImages,
        ...filesToAdd,
      ]);
    }

    if (validationErrors.length > 0) {
      setError(validationErrors.join(" "));
    }
  }

  function handleRemoveImage(index: number) {
    setImages((currentImages) =>
      currentImages.filter((_, currentIndex) => currentIndex !== index),
    );

    setError("");
    setSuccess("");
  }

  function handleMoveImage(
    index: number,
    direction: "up" | "down",
  ) {
    const newIndex =
      direction === "up" ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= images.length) return;

    setImages((currentImages) => {
      const updatedImages = [...currentImages];

      [
        updatedImages[index],
        updatedImages[newIndex],
      ] = [
        updatedImages[newIndex],
        updatedImages[index],
      ];

      return updatedImages;
    });

    setSuccess("");
  }

  async function handleConvert() {
    if (images.length === 0) {
      setError("Please select at least one image.");
      return;
    }

    setError("");
    setSuccess("");
    setIsConverting(true);

    try {
      const pdfBlob = await convertImagesToPdf(images, options);

      // Create a temporary download URL for the PDF.
      const downloadUrl = URL.createObjectURL(pdfBlob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "docuconvert-output.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(downloadUrl);

      setSuccess(
        "Your PDF has been generated and downloaded successfully.",
      );
    } catch (conversionError) {
      setError(
        conversionError instanceof Error
          ? conversionError.message
          : "An unexpected error occurred during conversion.",
      );
    } finally {
      setIsConverting(false);
    }
  }

  function handleReset() {
    setImages([]);
    setError("");
    setSuccess("");
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <section>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <FileImage size={26} />
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              Image to PDF
            </h2>

            <p className="text-sm text-base-content/60">
              Convert your images into a single PDF document.
            </p>
          </div>
        </div>
      </section>

      {error && (
        <div role="alert" className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div role="status" className="alert alert-success">
          <span>{success}</span>
        </div>
      )}

      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">
            Upload images
          </h3>

          <p className="text-sm text-base-content/60">
            Select the images you want to include in your PDF.
          </p>
        </div>

        <ImageUploader
          onFilesSelected={handleFilesSelected}
          disabled={isConverting || images.length >= MAX_FILES}
        />
      </section>

      <ImagePreview
        images={images}
        onRemove={handleRemoveImage}
        onMove={handleMoveImage}
        disabled={isConverting}
      />

      <ConversionSettings
        options={options}
        onChange={setOptions}
        disabled={isConverting}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-5">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleReset}
          disabled={isConverting || images.length === 0}
        >
          <RefreshCw size={17} />
          Clear selection
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleConvert}
          disabled={isConverting || images.length === 0}
        >
          {isConverting ? (
            <>
              <LoaderCircle className="animate-spin" size={18} />
              Converting...
            </>
          ) : (
            <>
              <Download size={18} />
              Convert to PDF
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ImageToPdfPage;

