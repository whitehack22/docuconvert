
import type {
  ConversionOptions,
  PageOrientation,
  PageSize,
} from "../types/converter.types";

interface ConversionSettingsProps {
  options: ConversionOptions;
  onChange: (options: ConversionOptions) => void;
  disabled?: boolean;
}

function ConversionSettings({
  options,
  onChange,
  disabled = false,
}: ConversionSettingsProps) {
  function handlePageSizeChange(value: PageSize) {
    onChange({
      ...options,
      pageSize: value,
    });
  }

  function handleOrientationChange(value: PageOrientation) {
    onChange({
      ...options,
      orientation: value,
    });
  }

  return (
    <section className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">
        <h3 className="card-title text-lg">
          PDF settings
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Page size
              </span>
            </label>

            <select
              className="select select-bordered w-full"
              value={options.pageSize}
              disabled={disabled}
              onChange={(event) =>
                handlePageSizeChange(
                  event.target.value as PageSize,
                )
              }
            >
              <option value="A4">A4</option>
              <option value="A3">A3</option>
              <option value="LETTER">Letter</option>
              <option value="LEGAL">Legal</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">
                Orientation
              </span>
            </label>

            <select
              className="select select-bordered w-full"
              value={options.orientation}
              disabled={disabled}
              onChange={(event) =>
                handleOrientationChange(
                  event.target.value as PageOrientation,
                )
              }
            >
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
            </select>
          </div>
        </div>

        <p className="mt-2 text-xs text-base-content/50">
          Each image will be placed on its own PDF page.
        </p>
      </div>
    </section>
  );
}

export default ConversionSettings;
