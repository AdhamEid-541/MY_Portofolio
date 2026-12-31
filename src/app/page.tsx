import Link from "next/link";
import {
  ArrowRight,
  Award,
  Brain,
  Cpu,
  Download,
  Eye,
  MessageCircle,
  Quote,
  Radar,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectCard } from "@/components/ProjectCard";
import { CERTIFICATIONS, TESTIMONIALS } from "@/data/credentials";
import { SITE, SPECIALTIES } from "@/data/site";
import { getFeaturedProjects, listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

const SPECIALTY_ICONS = [Brain, Radar, Cpu, Eye];

export default async function HomePage() {
  const [featured, allProjects] = await Promise.all([
    getFeaturedProjects(3),
    listProjects(),
  ]);

  const featuredTestimonial = TESTIMONIALS[0];

  return (
    <div className="relative">
      {/* ------------------------------------------------------------------ */}
      {/* HERO SECTION                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.07]">
        {/* Studio robotics background photo on desktop, carefully masked so left copy stays crisp */}
        <div className="pointer-events-none absolute inset-0 -z-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-robotics.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-[70%_40%] opacity-55 lg:opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090B10] via-[#090B10]/88 to-[#090B10]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-transparent to-[#090B10]/65" />
        </div>

        {/* Subtle technical grid overlay */}
        <div
          aria-hidden="true"
          className="bg-engineering-grid mask-radial-fade pointer-events-none absolute inset-0 -z-10 opacity-70"
        />

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-32 lg:pt-32">
          <div className="max-w-2xl">
            {/* Availability status pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-[#091512]/80 px-3.5 py-1.5 font-mono text-[11px] text-emerald-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{SITE.availability}</span>
            </div>

            <p className="mt-7 font-mono text-xs uppercase tracking-[0.18em] text-cyan-400 sm:text-sm">
              {SITE.title} · CS & Engineering Student
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[66px]">
              Adham Eid
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I train production-grade <span className="text-white">AI/ML models</span> and engineer{" "}
              <span className="text-white">autonomous robotics systems</span> — turning research
              architectures into fast, reliable intelligence deployed on real hardware.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#061018] shadow-[0_0_32px_rgba(34,211,238,0.28)] transition-all hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.42)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Me</span>
              </a>

              <a
                href={SITE.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0E121A]/80 px-5 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Compact telemetry stats */}
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.1] pt-7">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {String(allProjects.length).padStart(2, "0")}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Live Projects
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Yr 03
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  CS & Engineering
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  AI + ROS
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Core Focus
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SPECIALTIES                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
                01 // Core Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built across model training & physical autonomy
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-400 transition-colors hover:text-cyan-300"
            >
              <span>Full Bio & Stack</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SPECIALTIES.map((spec, idx) => {
            const Icon = SPECIALTY_ICONS[idx % SPECIALTY_ICONS.length];
            const isEmerald = spec.accent === "emerald";
            return (
              <Reveal key={spec.index} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6 transition-all duration-300 hover:border-white/20 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={
                        isEmerald
                          ? "flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                          : "flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300"
                      }
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-slate-600">{spec.index}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-slate-100">
                    {spec.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {spec.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {spec.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FEATURED PROJECTS                                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-y border-white/[0.07] bg-[#0B0E14]/70">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
                  02 // Selected Work
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Featured Engineering Projects
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                  Each project ships with multi-image documentation, benchmarks, tech stack
                  breakdowns, video demos, and downloadable technical PDFs.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
              >
                <span>Browse All ({allProjects.length})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <ProjectCard project={project} index={idx} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CREDENTIALS & TESTIMONIAL PREVIEW                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Highlight Testimonial */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E121A] p-7 sm:p-9 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
                    03 // Endorsements
                  </p>
                  <Quote className="h-6 w-6 text-cyan-400/35" aria-hidden="true" />
                </div>

                <blockquote className="mt-6 text-lg leading-relaxed text-slate-200 sm:text-xl">
                  “{featuredTestimonial.quote}”
                </blockquote>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-semibold text-cyan-300">
                    {featuredTestimonial.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {featuredTestimonial.author}
                    </div>
                    <div className="text-xs text-slate-400">
                      {featuredTestimonial.role} · {featuredTestimonial.organization}
                    </div>
                  </div>
                </div>
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  <span>All Testimonials & Certs</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Certifications Compact List */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E121A] p-7 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">
                    Verified Training
                  </p>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Certifications
                </h3>

                <ul className="mt-5 divide-y divide-white/[0.06]">
                  {CERTIFICATIONS.slice(0, 3).map((cert) => (
                    <li key={cert.id} className="py-3.5 first:pt-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-slate-100">
                            {cert.title}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-400">{cert.issuer}</div>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-slate-500">
                          {cert.date}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/credentials#certifications"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/35 hover:bg-emerald-400/10 hover:text-emerald-200"
              >
                <span>View All {CERTIFICATIONS.length} Certifications</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FINAL WHATSAPP CTA                                                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-dot-matrix relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0E1824] via-[#0D131E] to-[#0A1815] px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
                  Ready to Build Something Real?
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let’s discuss your AI model or robotics system.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  No slow contact forms or inbox queues — reach me directly on WhatsApp for
                  freelance scoping, collaboration, or engineering internship interviews.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#061018] shadow-[0_0_28px_rgba(34,211,238,0.28)] transition-all hover:bg-cyan-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message Me on WhatsApp</span>
                </a>
                <a
                  href={SITE.cvPath}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-slate-100 transition-colors hover:bg-white/[0.09]"
                >
                  <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
