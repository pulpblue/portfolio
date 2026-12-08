"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { CaseStudyImage } from "@/data/portfolio";

export function ZoomableGallery({
  groupName,
  images,
  allImages,
}: {
  groupName: string;
  images: CaseStudyImage[];
  allImages?: CaseStudyImage[];
}) {
  const galleryPool = allImages && allImages.length > 0 ? allImages : images;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selected =
    selectedIndex !== null ? galleryPool[selectedIndex] ?? null : null;

  const goPrev = () => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + galleryPool.length) % galleryPool.length
    );
  };

  const goNext = () => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % galleryPool.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, galleryPool.length]);

  return (
    <section className="mt-12">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[#666666]">
          {groupName}
        </h2>
        <span className="font-mono text-[11px] text-[#666666]">
          Click any screen · Use ← → to browse
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((img) => {
          const poolIdx = galleryPool.findIndex((item) => item.src === img.src);
          return (
            <figure
              key={img.src}
              onClick={() => setSelectedIndex(poolIdx >= 0 ? poolIdx : 0)}
              className="group cursor-zoom-in overflow-hidden rounded-2xl border border-black/10 bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative overflow-hidden rounded-xl bg-[#f4f4f2]">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="h-64 w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#0a0a0a] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </div>
              <figcaption className="mt-2.5 px-1 text-xs text-[#666666]">
                {img.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {selected && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-10"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center overflow-hidden rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="mb-3 flex w-full items-center justify-between">
              <span className="font-mono text-xs text-[#666666]">
                {selectedIndex + 1} / {galleryPool.length}
                {selected.group ? ` · ${selected.group}` : ""}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#0a0a0a] text-white transition-opacity hover:opacity-85"
                aria-label="Close zoom"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image + Prev/Next Controls */}
            <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden rounded-xl bg-[#f4f4f2] p-2">
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#0a0a0a] shadow-md transition-transform hover:scale-105"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={selected.src}
                alt={selected.caption}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />

              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#0a0a0a] shadow-md transition-transform hover:scale-105"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs font-medium text-[#0a0a0a]">
              {selected.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
