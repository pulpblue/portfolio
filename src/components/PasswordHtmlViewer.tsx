"use client";

import { useState } from "react";
import { ExternalLink, Lock, Unlock } from "lucide-react";

interface HtmlPage {
  label: string;
  path: string;
}

const FINAL_PREVIEW_MAP: Record<string, string> = {
  Home: "/images/curelink/final/Home page.png",
  "For Doctors": "/images/curelink/final/for Doctors.png",
  "PCOS / PCOD": "/images/curelink/final/Pcos.png",
  Pregnancy: "/images/curelink/final/Pregnancy careplan.png",
  Preconception: "/images/curelink/final/Preconception.png",
  Postpartum: "/images/curelink/final/Postpartum.png",
  "Weight Loss": "/images/curelink/final/About us.png",
};

export function PasswordHtmlViewer({
  password,
  pages,
}: {
  password: string;
  pages: HtmlPage[];
}) {
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [activePage, setActivePage] = useState(pages[0]);
  const [mode, setMode] = useState<"preview" | "html">("preview");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === password) {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!unlocked) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#b6ff00] text-[#0a0a0a]">
          <Lock className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-medium tracking-tight text-[#0a0a0a]">
          Live Curelink Website (Password Protected)
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-[#666666]">
          Enter the password to unlock and browse the Curelink website pages.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-5 flex max-w-xs flex-col gap-2.5 sm:flex-row"
        >
          <input
            type="password"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError(false);
            }}
            placeholder="Enter password"
            className="flex-1 rounded-xl border border-black/15 bg-[#f4f4f2] px-3.5 py-2 text-sm text-[#0a0a0a] outline-none focus:border-[#0a0a0a]"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[#0a0a0a] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Unlock
          </button>
        </form>

        {error && (
          <p className="mt-2.5 text-xs text-red-600">
            Incorrect password. Please try again.
          </p>
        )}
      </div>
    );
  }

  const previewImg =
    FINAL_PREVIEW_MAP[activePage.label] || "/images/curelink/final/Home page.png";

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f4f4f2] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#0a0a0a]">
          <Unlock className="h-3.5 w-3.5 text-emerald-600" />
          <span>Curelink Website</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {pages.map((page) => (
            <button
              key={page.path}
              type="button"
              onClick={() => setActivePage(page)}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs transition-colors ${
                activePage.path === page.path
                  ? "bg-[#0a0a0a] text-[#b6ff00]"
                  : "bg-white text-[#666666] hover:text-[#0a0a0a]"
              }`}
            >
              {page.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-lg border border-black/10 bg-white text-[11px]">
            <button
              type="button"
              onClick={() => setMode("preview")}
              className={`cursor-pointer px-2.5 py-1 ${
                mode === "preview"
                  ? "bg-[#0a0a0a] text-white"
                  : "text-[#666666]"
              }`}
            >
              Full Design
            </button>
            <button
              type="button"
              onClick={() => setMode("html")}
              className={`cursor-pointer px-2.5 py-1 ${
                mode === "html" ? "bg-[#0a0a0a] text-white" : "text-[#666666]"
              }`}
            >
              HTML Export
            </button>
          </div>
          <a
            href={activePage.path}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0a0a0a] hover:underline"
          >
            HTML
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {mode === "preview" ? (
        <div className="h-[620px] w-full overflow-y-auto bg-white">
          <img
            src={previewImg}
            alt={activePage.label}
            className="w-full object-contain"
          />
        </div>
      ) : (
        <iframe
          src={activePage.path}
          title={activePage.label}
          className="h-[620px] w-full bg-white"
        />
      )}
    </div>
  );
}
