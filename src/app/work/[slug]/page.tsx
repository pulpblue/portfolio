import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CASE_STUDIES, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { PasswordHtmlViewer } from "@/components/PasswordHtmlViewer";
import { OnboardingPrototype } from "@/components/OnboardingPrototype";
import { DrivePdfModal } from "@/components/DrivePdfModal";
import { ZoomableGallery } from "@/components/ZoomableGallery";
import { ScrollReveal } from "@/components/ScrollReveal";

const INTERNAL_CASE_STUDIES = CASE_STUDIES.filter(
  (study) => !study.externalDirectUrl
);

export function generateStaticParams() {
  return INTERNAL_CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = INTERNAL_CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${study.title} — ${PORTFOLIO_PROFILE.name}`,
    description: study.shortDescription,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = INTERNAL_CASE_STUDIES.findIndex(
    (item) => item.slug === slug
  );

  if (currentIndex === -1) {
    notFound();
  }

  const study = INTERNAL_CASE_STUDIES[currentIndex];
  const prevStudy =
    INTERNAL_CASE_STUDIES[
      (currentIndex - 1 + INTERNAL_CASE_STUDIES.length) %
        INTERNAL_CASE_STUDIES.length
    ];
  const nextStudy =
    INTERNAL_CASE_STUDIES[(currentIndex + 1) % INTERNAL_CASE_STUDIES.length];

  const groupedImages = study.images.reduce<Record<string, typeof study.images>>(
    (acc, img) => {
      const key = img.group || "Screens";
      if (!acc[key]) acc[key] = [];
      acc[key].push(img);
      return acc;
    },
    {}
  );

  return (
    <div className="min-h-screen bg-[#f4f4f2] text-[#0a0a0a]">
      {/* Sticky Minimal Top Bar */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f4f4f2]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#0a0a0a] hover:opacity-70"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            BACK TO INDEX
          </Link>

          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#666666]">
            <span className="h-2 w-2 rounded-full bg-[#b6ff00] ring-1 ring-black/20" />
            [{study.index} / {study.shortTitle.toUpperCase()}]
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
        {/* Hero */}
        <div className="border-b border-black/10 pb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs text-[#6e6a63]">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: study.accent }}
            />
            <span>{study.category}</span>
            <span>·</span>
            <span>{study.year}</span>
          </div>

          <h1 className="font-editorial text-4xl leading-[1.02] tracking-[-0.02em] text-[#141413] sm:text-6xl">
            {study.title}
          </h1>

          {/* 4-column Metadata Strip */}
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-6 sm:grid-cols-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6e6a63]">
                Role
              </p>
              <p className="mt-1 text-sm font-medium text-[#141413]">
                {study.role}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6e6a63]">
                Timeline
              </p>
              <p className="mt-1 text-sm font-medium text-[#141413]">
                {study.timeline}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6e6a63]">
                Team
              </p>
              <p className="mt-1 text-sm font-medium text-[#141413]">
                {study.team}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6e6a63]">
                Tools
              </p>
              <p className="mt-1 text-sm font-medium text-[#141413]">
                {study.tools.join(", ")}
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Body: Sticky TOC + Structured Narrative */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[#6e6a63]">
              Contents
            </p>
            <nav className="flex flex-row gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-2 lg:pb-0">
              <a
                href="#overview"
                className="shrink-0 font-mono text-xs text-[#6e6a63] hover:text-[#141413]"
              >
                → Overview
              </a>
              {study.sections.map((sec) => (
                <a
                  key={sec.number}
                  href={`#section-${sec.number}`}
                  className="shrink-0 font-mono text-xs text-[#6e6a63] hover:text-[#141413]"
                >
                  → [{sec.number}] {sec.title}
                </a>
              ))}
              {(study.passwordProtectedHtml || study.interactivePrototype) && (
                <a
                  href="#interactive"
                  className="shrink-0 font-mono text-xs text-[#6e6a63] hover:text-[#141413]"
                >
                  → Interactive Prototype
                </a>
              )}
              {study.images.length > 0 && (
                <a
                  href="#visuals"
                  className="shrink-0 font-mono text-xs text-[#6e6a63] hover:text-[#141413]"
                >
                  → Screens &amp; Visuals
                </a>
              )}
            </nav>

            {/* Metrics in Sidebar */}
            <div className="mt-8 hidden space-y-3 border-t border-black/10 pt-6 lg:block">
              {study.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-lg font-medium text-[#141413]">
                    {m.value}
                  </p>
                  <p className="text-xs text-[#6e6a63]">{m.label}</p>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Main Story */}
          <main className="min-w-0">
            {/* Overview */}
            <section
              id="overview"
              className="scroll-mt-20 border-l-2 pl-5 sm:pl-6"
              style={{ borderColor: study.accent }}
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#6e6a63]">
                [Overview]
              </p>
              <p className="mt-2.5 text-base leading-relaxed text-[#141413] sm:text-lg">
                {study.overview}
              </p>

              {study.drivePreviewUrl && study.drivePdfUrl && (
                <div className="mt-5">
                  <DrivePdfModal
                    previewUrl={study.drivePreviewUrl}
                    viewUrl={study.drivePdfUrl}
                    title={study.title}
                  />
                </div>
              )}
            </section>

            {/* Mobile Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-3 lg:hidden">
              {study.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-black/10 bg-white p-3.5"
                >
                  <p className="font-mono text-base font-medium text-[#141413]">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-[#6e6a63]">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Interactive Prototype / Password-Gated HTML */}
            {(study.passwordProtectedHtml || study.interactivePrototype) && (
              <ScrollReveal>
                <div id="interactive" className="mt-12 scroll-mt-20">
                  {study.passwordProtectedHtml && (
                    <PasswordHtmlViewer
                      password={study.passwordProtectedHtml.password}
                      pages={study.passwordProtectedHtml.pages}
                    />
                  )}
                  {study.interactivePrototype === "onboarding" && (
                    <OnboardingPrototype />
                  )}
                </div>
              </ScrollReveal>
            )}

            {/* Structured Story Sections (Each leading naturally to the next) */}
            <div className="mt-12 space-y-10">
              {study.sections.map((section, idx) => (
                <ScrollReveal key={section.number} delay={idx * 40}>
                  <section
                    id={`section-${section.number}`}
                    className="scroll-mt-20 rounded-2xl border border-black/10 bg-white p-6 sm:p-8"
                  >
                    <span className="font-mono text-xs text-[#666666]">
                      [section {section.number}]
                    </span>
                    <h2 className="mt-1.5 font-editorial text-2xl text-[#0a0a0a] sm:text-3xl">
                      {section.title}
                    </h2>

                    <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#0a0a0a]">
                      {section.leadIn}
                    </p>

                    {section.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-[15px]"
                      >
                        {p}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="mt-4 space-y-2 border-t border-black/5 pt-4">
                        {section.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0a0a0a]/85"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: study.accent }}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.callout && (
                      <div
                        className="mt-5 rounded-xl border-l-2 bg-[#f4f4f2] p-4"
                        style={{ borderColor: study.accent }}
                      >
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                          {section.callout.label}
                        </p>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-[#0a0a0a]">
                          {section.callout.text}
                        </p>
                      </div>
                    )}
                  </section>
                </ScrollReveal>
              ))}
            </div>

            {/* Zoomable Galleries */}
            {study.images.length > 0 && (
              <div id="visuals" className="scroll-mt-20">
                {Object.entries(groupedImages).map(([groupName, imgs]) => (
                  <ScrollReveal key={groupName}>
                    <ZoomableGallery
                      groupName={groupName}
                      images={imgs}
                      allImages={study.images}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}

            {/* Split Previous / Next Footer */}
            <div className="mt-14 grid grid-cols-1 gap-4 border-t border-black/10 pt-8 sm:grid-cols-2">
              <Link
                href={`/work/${prevStudy.slug}`}
                className="group rounded-2xl border border-black/10 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6e6a63]">
                  <ArrowLeft className="h-3 w-3" /> PREVIOUS
                </span>
                <p className="mt-1.5 font-editorial text-xl text-[#141413] group-hover:underline">
                  {prevStudy.title}
                </p>
              </Link>

              <Link
                href={`/work/${nextStudy.slug}`}
                className="group rounded-2xl border border-black/10 bg-white p-5 text-right transition-shadow hover:shadow-md"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6e6a63]">
                  NEXT <ArrowRight className="h-3 w-3" />
                </span>
                <p className="mt-1.5 font-editorial text-xl text-[#141413] group-hover:underline">
                  {nextStudy.title}
                </p>
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
