
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";

interface ImagePreviewProps {
  images: File[];
  onRemove: (index: number) => void;
  onMove: (index: number, direction: "up" | "down") => void;
  disabled?: boolean;
}

interface ImageItemProps {
  file: File;
  index: number;
  total: number;
  onRemove: () => void;
  onMove: (direction: "up" | "down") => void;
  disabled: boolean;
}

function ImageItem({
  file,
  index,
  total,
  onRemove,
  onMove,
  disabled,
}: ImageItemProps) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <figure className="h-36 bg-base-200">
        {previewUrl && (
          <img
            src={previewUrl}
            alt={file.name}
            className="h-full w-full object-contain p-2"
          />
        )}
      </figure>

      <div className="card-body gap-2 p-3">
        <p
          className="truncate text-sm font-medium"
          title={file.name}
        >
          {file.name}
        </p>

        <p className="text-xs text-base-content/50">
          {(file.size / (1024 * 1024)).toFixed(2)} MB
        </p>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            <button
              type="button"
              className="btn btn-ghost btn-xs"
              title="Move up"
              aria-label={`Move ${file.name} up`}
              disabled={disabled || index === 0}
              onClick={() => onMove("up")}
            >
              <ArrowUp size={15} />
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-xs"
              title="Move down"
              aria-label={`Move ${file.name} down`}
              disabled={disabled || index === total - 1}
              onClick={() => onMove("down")}
            >
              <ArrowDown size={15} />
            </button>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-xs text-error"
            title="Remove image"
            aria-label={`Remove ${file.name}`}
            disabled={disabled}
            onClick={onRemove}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ImagePreview({
  images,
  onRemove,
  onMove,
  disabled = false,
}: ImagePreviewProps) {
  if (images.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Selected images
        </h3>

        <span className="badge badge-primary">
          {images.length} / 20
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((file, index) => (
          <ImageItem
            key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
            file={file}
            index={index}
            total={images.length}
            onRemove={() => onRemove(index)}
            onMove={(direction) => onMove(index, direction)}
            disabled={disabled}
          />
        ))}
      </div>
    </section>
  );
}

export default ImagePreview;
