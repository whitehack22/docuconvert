import type {
  ImageFormat,
  ImageResolution,
  PdfToImageOptions,
} from "../types/pdf-to-image.types";

interface PdfConversionSettingsProps {
  options: PdfToImageOptions;
  onChange: (options: PdfToImageOptions) => void;
  disabled?: boolean;
}

function PdfConversionSettings({
  options,
  onChange,
  disabled = false,
}: PdfConversionSettingsProps) {
  const handleFormatChange = (format: ImageFormat) => {
    onChange({
      ...options,
      format,
    });
  };

  const handleResolutionChange = (
    resolution: ImageResolution,
  ) => {
    onChange({
      ...options,
      resolution,
    });
  };

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">
        <h3 className="card-title text-base">
          Conversion settings
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Image format
              </span>
            </label>

            <select
              className="select select-bordered w-full"
              value={options.format}
              onChange={(event) =>
                handleFormatChange(
                  event.target.value as ImageFormat,
                )
              }
              disabled={disabled}
            >
              <option value="png">PNG</option>
              <option value="jpeg">JPEG</option>
            </select>

            <p className="mt-1 text-xs text-base-content/60">
              PNG preserves image quality; JPEG produces
              smaller files in many cases.
            </p>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Resolution
              </span>
            </label>

            <select
              className="select select-bordered w-full"
              value={options.resolution}
              onChange={(event) =>
                handleResolutionChange(
                  event.target.value as ImageResolution,
                )
              }
              disabled={disabled}
            >
              <option value="standard">
                Standard – 72 DPI
              </option>
              <option value="high">
                High – 108 DPI
              </option>
              <option value="very-high">
                Very High – 144 DPI
              </option>
            </select>

            <p className="mt-1 text-xs text-base-content/60">
              Higher resolutions produce larger images.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PdfConversionSettings;