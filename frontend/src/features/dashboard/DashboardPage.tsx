import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileImage,
  Files,
  Scissors,
  Image,
  ShieldCheck,
} from "lucide-react";

const tools = [
  {
    title: "Image to PDF",
    description: "Convert JPG, PNG and WebP images into a PDF document.",
    icon: Image,
    path: "/image-to-pdf",
    available: true,
  },
  {
    title: "PDF to Image",
    description: "Convert PDF pages into image files.",
    icon: FileImage,
    path: "/pdf-to-image",
    available: true,
  },
  {
    title: "Merge PDF",
    description: "Combine multiple PDF documents into one file.",
    icon: Files,
    available: false,
  },
  {
    title: "Split PDF",
    description: "Extract selected pages from a PDF document.",
    icon: Scissors,
    available: false,
  },
];

const totalTools = tools.length;

const availableTools = tools.filter((tool) => tool.available).length;

const plannedTools = tools.filter((tool) => !tool.available).length;

function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <p className="text-sm font-medium text-primary">
          YOUR DOCUMENT WORKSPACE
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight">
          Welcome to DocuConvert
        </h2>

        <p className="mt-2 max-w-2xl text-base-content/60">
          Convert and manage your documents using your private,
          locally hosted document conversion workspace.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content/60">
                Total tools
              </span>
              <FileImage className="text-primary" size={22} />
            </div>
            <p className="text-3xl font-bold">{totalTools}</p>
            <p className="text-xs text-base-content/50">
              Sum of available and planned tools
            </p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content/60">
                Available tools
              </span>
              <FileImage className="text-primary" size={22} />
            </div>
            <p className="text-3xl font-bold">{availableTools}</p>
            <p className="text-xs text-base-content/50">
              Ready to use
            </p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content/60">
                Planned tools
              </span>
              <Files className="text-primary" size={22} />
            </div>
            <p className="text-3xl font-bold">{plannedTools}</p>
            <p className="text-xs text-base-content/50">
              Coming soon
            </p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content/60">
                Workspace status
              </span>
              <ShieldCheck className="text-success" size={22} />
            </div>
            <p className="text-xl font-bold text-success">Private</p>
            <p className="text-xs text-base-content/50">
              Running locally
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h3 className="text-xl font-semibold">Document tools</h3>
          <p className="mt-1 text-sm text-base-content/60">
            Select a tool to get started.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <div
                key={tool.title}
                className="card border border-base-300 bg-base-100 shadow-sm"
              >
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div className="rounded-lg bg-primary/10 p-3 text-primary">
                      <Icon size={24} />
                    </div>

                    {tool.available ? (
                      <span className="badge badge-success badge-outline">
                        Available
                      </span>
                    ) : (
                      <span className="badge badge-ghost">
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h4 className="card-title mt-3">{tool.title}</h4>

                  <p className="min-h-12 text-sm text-base-content/60">
                    {tool.description}
                  </p>

                  <div className="card-actions mt-4">
                    {tool.available ? (
                      <Link
                        to={tool.path!}
                        className="btn btn-primary btn-sm"
                      >
                        Open tool
                        <ArrowRight size={16} />
                      </Link>
                    ) : (
                      <button
                        className="btn btn-ghost btn-sm"
                        disabled
                      >
                        Not available yet
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
