"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FileText, X } from "lucide-react";

export function DrivePdfModal({
  previewUrl,
  viewUrl,
  title,
}: {
  previewUrl: string;
  viewUrl: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#141413] px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
      >
        <FileText className="h-3.5 w-3.5" />
        Open Research PDF Reader
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-black/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/10 bg-[#f8f7f4] px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#6e6a63]">
                  PDF Reader · Team FishBowl
                </p>
                <h3 className="text-sm font-medium text-[#141413]">{title}</h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#141413] hover:bg-black/5"
                >
                  Open in Drive
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-black/10 bg-white text-[#141413] hover:bg-black/5"
                  aria-label="Close PDF reader"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <iframe
              src={previewUrl}
              title={title}
              className="w-full flex-1 bg-[#f2f0ec]"
              allow="autoplay"
            />
          </div>
        </div>
      )}
    </>
  );
}
