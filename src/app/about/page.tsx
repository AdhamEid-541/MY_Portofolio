import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, GraduationCap, MessageCircle, Terminal } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { ABOUT_CONTENT, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Adham Eid — Intelligent Systems Engineer and third-year CS & Engineering student specializing in training AI/ML models and autonomous robotics.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <Reveal>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
              About // Engineering Profile
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {ABOUT_CONTENT.headline}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-200 sm:text-xl">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#061018] transition-colors hover:bg-cyan-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Me</span>
              </a>
              <a
                href={SITE.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Snapshot Card */}
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E121A]">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#090B10]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-robotics.jpg"
                  alt="Autonomous robotic arm and LiDAR hardware setup"
                  className="h-full w-full object-cover object-right"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E121A] via-transparent to-transparent" />
              </div>

              <div className="space-y-4 p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-400">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quick Facts</span>
                </div>

                <dl className="divide-y divide-white/[0.06] text-sm">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500">Name</dt>
                    <dd className="font-medium text-slate-100">{SITE.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500">Role</dt>
                    <dd className="text-right font-medium text-slate-100">{SITE.title}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500">Status</dt>
                    <dd className="text-right text-slate-200">3rd-Year CS & Eng.</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500">Specialties</dt>
                    <dd className="text-right text-slate-200">AI/ML · Robotics</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500">Availability</dt>
                    <dd className="text-right font-medium text-emerald-300">Open to Work</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500">WhatsApp</dt>
                    <dd className="font-mono text-xs text-cyan-300">{SITE.whatsappDisplay}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </Reveal>

      {/* Engineering Principles */}
      <section className="mt-20 border-t border-white/[0.07] pt-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
            01 // Engineering Philosophy
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            How I approach complex systems
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ABOUT_CONTENT.principles.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6"
              >
                <span className="font-mono text-xs text-cyan-400">{item.index}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Technical Stack Matrix */}
      <section className="mt-20 border-t border-white/[0.07] pt-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
            02 // Technical Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Tools, frameworks & hardware platforms
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ABOUT_CONTENT.skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-[#090B10] px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Education & Experience Timeline */}
      <section className="mt-20 border-t border-white/[0.07] pt-16">
        <Reveal>
          <div className="flex items-center gap-2 text-cyan-400">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.16em]">
              03 // Education & Experience
            </p>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Building while studying
          </h2>

          <div className="mt-8 space-y-5 border-l border-white/[0.1] pl-6 sm:pl-8">
            {ABOUT_CONTENT.journey.map((entry) => (
              <div
                key={entry.title}
                className="relative rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#090B10] sm:-left-[39px]"
                />
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {entry.title}
                  </h3>
                  <span className="font-mono text-xs text-cyan-400">{entry.period}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-400">{entry.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
