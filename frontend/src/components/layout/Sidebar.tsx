
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Image,
  FileImage,
  Files,
  Scissors,
  Settings,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Image to PDF",
    path: "/image-to-pdf",
    icon: Image,
  },
  { 
    name: "PDF to Image", 
    path: "/pdf-to-image", 
    icon: FileImage 
  },
];

const comingSoon = [
  { name: "Merge PDF", icon: Files },
  { name: "Split PDF", icon: Scissors },
];

function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
          border-r border-base-300 bg-base-100 transition-transform
          duration-200 lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-base-300 px-5">
          <div className="flex items-center gap-2">
            <FileImage className="text-primary" size={25} />
            <span className="text-xl font-bold">DocuConvert</span>
          </div>

          <button
            className="btn btn-ghost btn-sm lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-base-content/50">
            Workspace
          </p>

          <ul className="menu gap-1 p-0">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      isActive
                        ? "active font-semibold"
                        : ""
                    }
                  >
                    <Icon size={18} />
                    {item.name}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-base-content/50">
            More tools
          </p>

          <ul className="menu gap-1 p-0">
            {comingSoon.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.name}>
                  <a className="pointer-events-none opacity-50">
                    <Icon size={18} />
                    {item.name}
                    <span className="badge badge-xs">Soon</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border-t border-base-300 p-4">
          <div className="flex items-center gap-3 rounded-lg p-2">
            <Settings size={18} className="text-base-content/60" />
            <span className="text-sm">Local workspace</span>
            <span className="badge badge-success badge-xs">Private</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
