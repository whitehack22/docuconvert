import { useRef } from "react";
import { FileUp, FileText } from "lucide-react";

interface PdfUploaderProps {
  onFileSelected: (file: File | null) => void;
  disabled?: boolean;
}

function PdfUploader({
  onFileSelected,
  disabled = false,
}: PdfUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0] ?? null;

    onFileSelected(file);

    // Allow selecting the same file again.
    event.target.value = "";
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
  ) => {
    event.preventDefault();

    if (disabled) return;

    const file = event.dataTransfer.files[0];

    if (file) {
      onFileSelected(file);
    }
  };

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="rounded-xl border-2 border-dashed border-base-300 bg-base-200/40 p-8 text-center transition hover:border-primary"
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={handleFileChange}
        disabled={disabled}
      />

      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <FileUp size={30} />
      </div>

      <h3 className="text-lg font-semibold">
        Upload your PDF
      </h3>

      <p className="mt-2 text-sm text-base-content/60">
        Drag and drop a PDF here, or browse your computer.
      </p>

      <button
        type="button"
        className="btn btn-primary mt-5"
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
      >
        <FileText size={18} />
        Choose PDF
      </button>

      <p className="mt-4 text-xs text-base-content/50">
        PDF files only · Maximum file size: 25 MB
      </p>
    </div>
  );
}

export default PdfUploader;