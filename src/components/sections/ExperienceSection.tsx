import { experienceEntries, type ExperienceEntry } from "@/content/experience";

function badgeClass(authority: ExperienceEntry["authorityType"]) {
  if (authority === "Operational Leadership" || authority === "Program Lead") {
    return "bg-[oklch(1_0_0/0.08)] text-[#f5f5f3] border border-[oklch(1_0_0/0.16)]";
  }
  if (authority === "Oversight (Non-Operational)") {
    return "bg-[oklch(1_0_0/0.04)] text-[#c8cdd4] border border-[oklch(1_0_0/0.11)]";
  }
  return "bg-transparent text-[#9299a3] border border-[oklch(1_0_0/0.1)]";
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip scroll-mt-24 pt-24 pb-28 sm:pt-28 sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-shift-band
          className="flex flex-col gap-5 pb-14 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2
            id="experience-heading"
            data-shift-left
            className="display-chapter text-[#f5f5f3]"
          >
            Experience &amp; Leadership
          </h2>
          <p
            data-shift-right
            className="max-w-[48ch] text-[15px] leading-relaxed text-[#9299a3] text-pretty"
          >
            Organizational roles listed chronologically, distinguishing direct
            operational leadership from non-operational Steering Committee
            oversight.
          </p>
        </div>

        {/* Chronological timeline with growing Cool Titanium spine & outward-blooming entries */}
        <div className="relative">
          <div
            className="absolute left-[11px] md:left-[168px] top-0 bottom-0 w-px bg-[oklch(1_0_0/0.1)]"
            aria-hidden="true"
          />
          <div
            data-experience-spine
            className="absolute left-[11px] md:left-[168px] top-0 bottom-0 w-[2px] -ml-[0.5px] bg-[#c8cdd4]"
            aria-hidden="true"
          />

          <div
            className="h-px w-full bg-[oklch(1_0_0/0.1)]"
            aria-hidden="true"
          />

          <ol>
            {experienceEntries.map((entry) => (
              <li
                key={`${entry.organization}-${entry.role}`}
                data-shift-band
                data-timeline-entry
                className="relative grid grid-cols-1 gap-3 border-b border-[oklch(1_0_0/0.09)] py-8 pl-8 rounded-[10px] transition-colors duration-[240ms] hover:bg-[oklch(1_0_0/0.025)] md:grid-cols-[132px_1fr] md:gap-12 md:pl-3 md:pr-4"
              >
                <span
                  data-timeline-dot
                  data-active="false"
                  aria-hidden="true"
                  className="timeline-dot absolute left-[11px] md:left-[168px] top-[38px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#c8cdd4] bg-[#0a0b0d]"
                />

                <div
                  data-bloom-left
                  className="font-mono text-[13px] font-semibold tabular-nums text-[#c8cdd4] md:pt-0.5 will-change-transform"
                >
                  {entry.period}
                </div>

                <div
                  data-bloom-right
                  className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8 will-change-transform"
                >
                  <div className="lg:col-span-5">
                    <h3 className="text-lg font-bold tracking-[-0.015em] text-[#f5f5f3] sm:text-xl text-balance">
                      {entry.role}
                    </h3>
                    <p className="mt-1 text-[14.5px] font-medium text-[#c8cdd4]">
                      {entry.organization}
                    </p>
                    <span
                      className={`mt-2.5 inline-flex items-center rounded-[6px] px-2.5 py-1 text-[12px] font-medium ${badgeClass(
                        entry.authorityType,
                      )}`}
                    >
                      {entry.authorityType}
                    </span>
                  </div>

                  <p className="lg:col-span-7 max-w-[60ch] text-[15.5px] leading-relaxed text-[#9299a3] text-pretty">
                    {entry.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
