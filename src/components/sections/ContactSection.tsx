import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="surface-basalt py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div data-scroll-reveal className="max-w-[920px]">
          <h2 id="contact-heading" className="display-closing text-[#eef0ec]">
            Let&apos;s build something thoughtful.
          </h2>
          <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-[#b2b8b3]">
            Open to conversations around internships, software &amp; product
            work, data analytics, and honest technical collaborations.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="btn-press inline-flex min-h-[48px] items-center gap-2 bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc] break-all"
            >
              <span>{profile.email}</span>
              <ArrowUpRight className="btn-arrow-up h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <CopyEmailButton email={profile.email} />
          </div>

          <div
            data-draw-rule
            className="mt-10 h-px w-full bg-[rgba(238,240,236,0.14)]"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center gap-8 pt-8 text-[15px]">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-press editorial-sweep min-h-[44px] text-[#eef0ec] hover:text-[#8ad4bc]"
            >
              <span>GitHub (@Natvelniel)</span>
              <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-press editorial-sweep min-h-[44px] text-[#eef0ec] hover:text-[#8ad4bc]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
