import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { RollingText } from "@/components/ui/RollingText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CornerMarks } from "@/components/ui/CornerMarks";
import { CircularStamp } from "@/components/ui/CircularStamp";
import { CopyLinkButton, LiveWibClock } from "@/components/ui/LiveWibClock";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="dark-atmosphere-right sheet-seam-dark relative z-10 overflow-x-clip py-28 sm:py-36 lg:py-40"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word right-[-2vw] bottom-8 text-[rgba(238,240,236,0.03)]"
      >
        TALK
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <CircularStamp
              tone="dark"
              size={104}
              className="mb-8 hidden sm:flex"
            />

            <h2 id="contact-heading" className="display-closing text-[#eef0ec]">
              <span className="line-mask">
                <span data-split-line className="inline-block">
                  Let&apos;s build something
                </span>
              </span>
              <span className="line-mask">
                <span
                  data-motion="drift-left"
                  className="serif-soul inline-block text-[1.12em] text-[#8ad4bc]"
                >
                  thoughtful.
                </span>
              </span>
            </h2>
            <p
              data-motion="calm-fade"
              className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-[#b2b8b3]"
            >
              Open to conversations around internships, software &amp; product
              work, data analytics, and honest technical collaborations.
            </p>

            <div
              data-scroll-reveal
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <span data-magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="Email"
                  className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-[9px] bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc] break-all"
                >
                  <span>{profile.email}</span>
                  <ArrowUpRight className="btn-arrow-up h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </span>
              <CopyEmailButton email={profile.email} />
            </div>
          </div>

          {/* Right direct directory & verified details card */}
          <SpotlightCard
            as="aside"
            tone="dark"
            className="lg:col-span-5 rounded-[14px] border border-[rgba(238,240,236,0.13)] bg-[#161b19] p-6 sm:p-8"
          >
            <CornerMarks tone="teal" insetClass="inset-3" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(238,240,236,0.1)] pb-4">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#8ad4bc]">
                  <span
                    className="status-pulse h-2 w-2 rounded-full bg-[#8ad4bc]"
                    aria-hidden="true"
                  />
                  Open to conversations
                </span>
                <LiveWibClock />
              </div>

              <dl className="divide-y divide-[rgba(238,240,236,0.09)] text-[14px]">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#8f9891]">Base</dt>
                  <dd className="font-medium text-[#eef0ec]">{profile.city}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#8f9891]">Coords</dt>
                  <dd className="font-mono text-[12px] tabular-nums text-[#b2b8b3]">
                    7.7956° S · 110.3695° E
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#8f9891]">Education</dt>
                  <dd className="font-medium text-[#eef0ec] text-right">
                    {profile.degree} · UKDW
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#8f9891]">Focus</dt>
                  <dd className="font-medium text-[#eef0ec] text-right">
                    Software · Product · Analytics
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-col gap-2 border-t border-[rgba(238,240,236,0.1)] pt-5">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Open"
                  className="btn-press flex min-h-[44px] items-center justify-between rounded-[9px] border border-[rgba(238,240,236,0.12)] bg-[#101312]/60 px-4 text-[14px] font-medium text-[#eef0ec] hover:border-[#8ad4bc] hover:text-[#8ad4bc]"
                >
                  <RollingText label="GitHub (@Natvelniel)" />
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Open"
                  className="btn-press flex min-h-[44px] items-center justify-between rounded-[9px] border border-[rgba(238,240,236,0.12)] bg-[#101312]/60 px-4 text-[14px] font-medium text-[#eef0ec] hover:border-[#8ad4bc] hover:text-[#8ad4bc]"
                >
                  <RollingText label="LinkedIn" />
                  <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                </a>
                <CopyLinkButton />
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
