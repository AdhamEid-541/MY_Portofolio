import type { Metadata } from "next";
import { Award, ExternalLink, MessageCircle, Quote } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { CERTIFICATIONS, TESTIMONIALS } from "@/data/credentials";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Testimonials & Certifications",
  description:
    "Client testimonials and technical certifications covering AI/ML model training, computer vision, edge deployment, and ROS 2 robotics.",
};

export default function CredentialsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Page Header */}
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.07] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
              Credentials // Social Proof
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Testimonials & Certifications
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Placeholder endorsements and training credentials ready for you to update anytime
              inside{" "}
              <code className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                src/data/credentials.ts
              </code>
              .
            </p>
          </div>

          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#061018] transition-colors hover:bg-cyan-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message Me</span>
          </a>
        </div>
      </Reveal>

      {/* Testimonials */}
      <section className="mt-14" aria-labelledby="testimonials-heading">
        <div className="flex items-center gap-2.5">
          <Quote className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <h2
            id="testimonials-heading"
            className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400"
          >
            01 // Client & Collaborator Testimonials ({TESTIMONIALS.length})
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E121A] p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                      {item.context}
                    </span>
                    <Quote className="h-5 w-5 text-cyan-400/30" aria-hidden="true" />
                  </div>
                  <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-200">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3.5 border-t border-white/[0.07] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-semibold text-cyan-300">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">
                      {item.author}
                    </div>
                    <div className="truncate text-xs text-slate-400">{item.role}</div>
                    <div className="truncate text-[11px] text-slate-500">
                      {item.organization}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section
        id="certifications"
        className="mt-20 border-t border-white/[0.07] pt-14"
        aria-labelledby="certifications-heading"
      >
        <div className="flex items-center gap-2.5">
          <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <h2
            id="certifications-heading"
            className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300"
          >
            02 // Certifications & Technical Training ({CERTIFICATIONS.length})
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6 transition-colors hover:border-emerald-400/30">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-300">
                      {cert.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{cert.date}</span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.07] bg-[#090B10] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <span className="truncate font-mono text-[11px] text-slate-500">
                    ID: {cert.credentialId}
                  </span>
                  <a
                    href={cert.credentialUrl}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-slate-300 transition-colors hover:text-emerald-300"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
