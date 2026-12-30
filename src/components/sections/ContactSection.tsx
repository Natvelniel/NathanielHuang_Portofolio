import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { RollingText } from "@/components/ui/RollingText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip scroll-mt-24 border-t border-[oklch(1_0_0/0.08)] py-28 sm:py-36 lg:py-44"
    >
      {/* Soft sculpted radial studio bloom behind closing statement */}
      <div
        aria-hidden="true"
        className="ambient-breathe-slow pointer-events-none absolute left-[28%] top-1/2 h-[540px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(ellipse, rgba(220, 228, 238, 0.14) 0%, rgba(146, 156, 170, 0.045) 45%, transparent 72%)",
        }}
      />

      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word right-[-2vw] bottom-8 text-[oklch(1_0_0/0.026)]"
      >
        TALK
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-shift-band
          data-no-exit="true"
          className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <div data-shift-left className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="display-closing text-[#f5f5f3]"
            >
              Let&apos;s build something{" "}
              <span className="serif-soul text-[1.12em] text-[#c8cdd4]">
                thoughtful.
              </span>
            </h2>
            <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-[#9299a3] text-pretty">
              Open to conversations around internships, software &amp; product
              work, data analytics, and honest technical collaborations.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span data-magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-press btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#f5f5f3] ps-6 pe-[22px] py-3 text-[15px] font-semibold text-[#08090a] hover:bg-[#dce0e6] break-all"
                >
                  <span>{profile.email}</span>
                  <ArrowUpRight
                    className="btn-arrow-up h-4 w-4 shrink-0"
                    strokeWidth={2}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </a>
              </span>
              <CopyEmailButton email={profile.email} />
            </div>
          </div>

          <div data-shift-right className="lg:col-span-5">
            <SpotlightCard
              as="aside"
              tone="elevated"
              className="surface-elevated p-6 sm:p-8"
            >
              <div className="relative z-10">
                <dl className="divide-y divide-[oklch(1_0_0/0.09)] text-[14px]">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#9299a3]">Location</dt>
                    <dd className="font-medium text-[#f5f5f3]">{profile.city}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#9299a3]">Education</dt>
                    <dd className="font-medium text-[#f5f5f3] text-right">
                      {profile.degree} · UKDW
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#9299a3]">Focus</dt>
                    <dd className="font-medium text-[#f5f5f3] text-right">
                      Software · Product · Analytics
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2 border-t border-[oklch(1_0_0/0.09)] pt-5">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-press flex min-h-[44px] items-center justify-between rounded-[8px] border border-[oklch(1_0_0/0.1)] bg-[#0b0d10] ps-4 pe-3.5 text-[14px] font-medium text-[#f5f5f3] hover:border-[oklch(1_0_0/0.22)] hover:text-[#c8cdd4]"
                  >
                    <RollingText label="GitHub (@Natvelniel)" accentClass="text-[#c8cdd4]" />
                    <ArrowUpRight
                      className="btn-arrow-up h-4 w-4"
                      strokeWidth={1.75}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-press flex min-h-[44px] items-center justify-between rounded-[8px] border border-[oklch(1_0_0/0.1)] bg-[#0b0d10] ps-4 pe-3.5 text-[14px] font-medium text-[#f5f5f3] hover:border-[oklch(1_0_0/0.22)] hover:text-[#c8cdd4]"
                  >
                    <RollingText label="LinkedIn" accentClass="text-[#c8cdd4]" />
                    <ArrowUpRight
                      className="btn-arrow-up h-4 w-4"
                      strokeWidth={1.75}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
