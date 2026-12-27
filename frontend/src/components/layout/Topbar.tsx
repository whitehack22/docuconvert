
import { Menu, ShieldCheck } from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-base-300 bg-base-100 px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          className="btn btn-ghost btn-sm lg:hidden"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <h1 className="text-lg font-semibold">Workspace</h1>
      </div>

      <div className="flex items-center gap-2 text-sm text-base-content/60">
        <ShieldCheck size={18} className="text-success" />
        <span className="hidden sm:inline">Local and private</span>
      </div>
    </header>
  );
}

export default Topbar;
