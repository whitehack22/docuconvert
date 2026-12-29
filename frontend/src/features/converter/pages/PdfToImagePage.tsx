import { useState } from "react";
import {
  FileArchive,
  FileText,
  RefreshCcw,
  Download,
  Image as ImageIcon,
  LoaderCircle,
  X,
} from "lucide-react";

import PdfUploader from "../components/PdfUploader";
import PdfConversionSettings from "../components/PdfConversionSettings";

import { convertPdfToImages } from "../services/pdf-to-image.service";

import type { PdfToImageOptions } from "../types/pdf-to-image.types";

const MAX_FILE_SIZE = 25 * 1024 * 1024;

function PdfToImagePage() {
  const [pdf, setPdf] = useState<File | null>(null);

  const [options, setOptions] = useState<PdfToImageOptions>({
    format: "png",
    resolution: "standard",
  });

  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFileSelected = (file: File | null) => {
    setError("");
    setSuccess("");

    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("The PDF file must not exceed 25 MB.");
      return;
    }

    if (file.size === 0) {
      setError("The selected PDF file is empty.");
      return;
    }

    setPdf(file);
  };

  const handleRemovePdf = () => {
    setPdf(null);
    setError("");
    setSuccess("");
  };

  const handleConvert = async () => {
    if (!pdf) {
      setError("Please select a PDF file first.");
      return;
    }

    setIsConverting(true);
    setError("");
    setSuccess("");

    try {
      const zipBlob = await convertPdfToImages(pdf, options);

      const downloadUrl = URL.createObjectURL(zipBlob);

      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = "docuconvert-images.zip";

      document.body.appendChild(link);
      link.click();
      link.remove();

      // Delay cleanup to allow the browser to start the download.
      window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 1000);

      setSuccess("Your PDF has been converted successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred during conversion.",
      );
    } finally {
      setIsConverting(false);
    }
  };

  const formatFileSize = (size: number) => {
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-base-content/60">
          <ImageIcon size={16} />
          <span>Conversion tools</span>
          <span>/</span>
          <span>PDF to Image</span>
        </div>

        <h1 className="text-2xl font-bold">
          PDF to Image
        </h1>

        <p className="mt-1 text-sm text-base-content/60">
          Convert PDF pages into high-quality PNG or JPEG images.
        </p>
      </div>

      {/* Error message */}
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Success message */}
      {success && (
        <div className="alert alert-success">
          <span>{success}</span>
        </div>
      )}

      {/* PDF uploader */}
      {!pdf ? (
        <PdfUploader
          onFileSelected={handleFileSelected}
          disabled={isConverting}
        />
      ) : (
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-error/10 text-error">
                  <FileText size={26} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold">
                    {pdf.name}
                  </h3>

                  <p className="text-sm text-base-content/60">
                    {formatFileSize(pdf.size)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-ghost btn-sm btn-square"
                onClick={handleRemovePdf}
                disabled={isConverting}
                aria-label="Remove PDF"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-success">
              <FileArchive size={15} />
              PDF ready for conversion
            </div>
          </div>
        </div>
      )}

      {/* Conversion settings */}
      <PdfConversionSettings
        options={options}
        onChange={setOptions}
        disabled={isConverting}
      />

      {/* Conversion button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setPdf(null);
            setError("");
            setSuccess("");
          }}
          disabled={isConverting || !pdf}
        >
          <RefreshCcw size={17} />
          Reset
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleConvert}
          disabled={!pdf || isConverting}
        >
          {isConverting ? (
            <>
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
              Converting...
            </>
          ) : (
            <>
              <Download size={18} />
              Convert to Images
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default PdfToImagePage;