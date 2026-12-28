
import { useRef } from "react";
import { ImagePlus, UploadCloud } from "lucide-react";

interface ImageUploaderProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

function ImageUploader({
  onFilesSelected,
  disabled = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selectedFiles = Array.from(event.target.files ?? []);

    onFilesSelected(selectedFiles);

    // Allows the user to select the same file again later.
    event.target.value = "";
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();

    if (disabled) return;

    const droppedFiles = Array.from(event.dataTransfer.files);

    onFilesSelected(droppedFiles);
  }

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="rounded-xl border-2 border-dashed border-base-300 bg-base-200/40 p-8 text-center transition hover:border-primary"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        disabled={disabled}
        onChange={handleFileChange}
      />

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <UploadCloud size={28} />
      </div>

      <h3 className="mt-4 text-lg font-semibold">
        Upload your images
      </h3>

      <p className="mt-2 text-sm text-base-content/60">
        Drag and drop your images here, or browse your computer.
      </p>

      <button
        type="button"
        className="btn btn-primary mt-5"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        <ImagePlus size={18} />
        Select images
      </button>

      <p className="mt-4 text-xs text-base-content/50">
        JPG, PNG and WebP · Maximum 10 MB per image · Up to 20 images
      </p>
    </div>
  );
}

export default ImageUploader;
