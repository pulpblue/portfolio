import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#f2f0ec] text-[#141413]">
      <div className="mx-auto w-full max-w-3xl px-5 pt-10 pb-20 sm:px-8 sm:pt-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#141413] transition-colors hover:bg-black/5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to index
          </Link>

          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            download="Resume_Rajatkumar_Shahare_2026.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-7 sm:p-10">
          <header className="border-b border-black/10 pb-6">
            <h1 className="font-editorial text-4xl tracking-[-0.02em] text-[#141413]">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="mt-1 text-sm text-[#6e6a63]">
              {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.email}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#141413]/90">
              {PORTFOLIO_PROFILE.summary}
            </p>
          </header>

          <section className="mt-6 space-y-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#6f6f6f]">
                Experience
              </h2>
              <div className="mt-4 space-y-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#171717]">
                      Curelink — Visual Designer (Design Lead)
                    </h3>
                    <span className="font-mono text-xs text-[#6f6f6f]">
                      Jun 2024 – Jul 2025
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[#6f6f6f]">
                    <li>
                      Led end-to-end UX/UI design for Disha, Curelink&apos;s MVP
                      AI Dietitian across mobile app and website.
                    </li>
                    <li>
                      Designed a streamlined patient onboarding flow, reducing
                      dietitian consultation and CRM data-entry time.
                    </li>
                    <li>
                      Collaborated with PMs, co-founders, and engineers to
                      improve Aceso, Curelink&apos;s in-house CRM platform.
                    </li>
                    <li>
                      Designed and launched Curelink&apos;s website,
                      contributing to ₹80,000 in converted leads in month one.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#171717]">
                      Immutly — Graphic Designer
                    </h3>
                    <span className="font-mono text-xs text-[#6f6f6f]">
                      Apr 2023 – Feb 2024
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[#6f6f6f]">
                    <li>
                      Redesigned Immutly&apos;s website and revamped the Wallet
                      App UI.
                    </li>
                    <li>
                      Created product &amp; brand assets for the NFT Marketplace
                      and Digital Product Passport platform.
                    </li>
                    <li>
                      Designed pitch decks that helped secure Immutly&apos;s
                      first 15 clients.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#171717]">
                      Leanhippo Marketers — Graphic Designer
                    </h3>
                    <span className="font-mono text-xs text-[#6f6f6f]">
                      Apr 2022 – Dec 2022
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#6f6f6f]">
                    Designed campaigns for Carlsberg India (CSR), Beangood
                    Coffee (copywriting + design), Formica India, and more.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 pt-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[#6f6f6f]">
                Education &amp; Skills
              </h2>
              <p className="mt-3 text-sm text-[#171717]">
                <strong>M.A., Experience Design</strong> — Srishti Manipal
                Institute of Design (Present)
              </p>
              <p className="mt-1 text-sm text-[#171717]">
                <strong>B.Des, Fashion Design</strong> — Apeejay Institute of
                Design (2021)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#6f6f6f]">
                User Research, Semi-Structured Interviews, Journey Mapping,
                Information Architecture, Wireframing, UX/UI Design, Brand
                Identity, Figma, Framer, Illustrator, Photoshop, After Effects.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
