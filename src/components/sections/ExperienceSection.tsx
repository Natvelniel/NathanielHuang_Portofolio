import { experienceEntries, type ExperienceEntry } from "@/content/experience";

function badgeClass(authority: ExperienceEntry["authorityType"]) {
  if (authority === "Operational Leadership" || authority === "Program Lead") {
    return "bg-[rgba(28,94,78,0.11)] text-[#1c5e4e] border border-[rgba(28,94,78,0.24)]";
  }
  if (authority === "Oversight (Non-Operational)") {
    return "bg-[rgba(16,19,18,0.05)] text-[#2f3632] border border-[rgba(16,19,18,0.16)]";
  }
  return "bg-transparent text-[#444c47] border border-[rgba(16,19,18,0.12)]";
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="surface-silver-muted sheet-seam-tonal relative z-10 overflow-x-clip py-24 sm:py-32 lg:py-36"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word left-[-2vw] top-14 text-[rgba(16,19,18,0.032)]"
      >
        TRACK
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-5 pb-14 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="experience-heading"
            className="display-chapter text-[#101312]"
          >
            <span className="line-mask">
              <span data-split-line className="inline-block">
                Experience &amp;
              </span>
            </span>
            <span className="line-mask">
              <span data-split-line className="inline-block">
                Leadership
              </span>
            </span>
          </h2>
          <p
            data-scroll-reveal
            className="max-w-[46ch] text-[15px] leading-relaxed text-[#444c47]"
          >
            Organizational work listed chronologically, distinguishing direct
            leadership roles from non-operational Steering Committee oversight.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden md:block absolute left-[172px] top-0 bottom-0 w-px bg-[rgba(16,19,18,0.16)]"
            aria-hidden="true"
          />
          <div
            data-experience-spine
            className="hidden md:block absolute left-[172px] top-0 bottom-0 w-[2px] -ml-[0.5px] bg-[#1c5e4e]"
            aria-hidden="true"
          />

          <div
            data-draw-rule
            className="h-px w-full bg-[rgba(16,19,18,0.16)]"
            aria-hidden="true"
          />

          <ol className="pt-2 space-y-1">
            {experienceEntries.map((entry, idx) => (
              <li
                key={`${entry.organization}-${entry.role}`}
                data-motion={idx % 2 === 0 ? "drift-left" : "drift-right"}
                className="exp-row relative grid grid-cols-1 gap-4 border-b border-[rgba(16,19,18,0.12)] px-3 py-8 md:grid-cols-[132px_1fr] md:gap-12 md:px-4"
              >
                <span
                  data-timeline-dot
                  data-active="false"
                  aria-hidden="true"
                  className="timeline-dot hidden md:block absolute left-[172px] top-[38px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#444c47] bg-[#e1e5df]"
                />

                <div className="font-mono text-[13px] font-semibold tabular-nums text-[#1c5e4e] md:pt-0.5">
                  {entry.period}
                </div>

                <div className="exp-row-shift grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-5">
                    <h3 className="text-xl font-bold tracking-[-0.015em] text-[#101312]">
                      {entry.organization}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-[#2f3632]">
                      {entry.role}
                    </p>
                    <span
                      className={`mt-2.5 inline-flex items-center rounded-[7px] px-2.5 py-0.5 text-[11.5px] font-semibold tracking-[0.02em] ${badgeClass(
                        entry.authorityType,
                      )}`}
                    >
                      {entry.authorityType}
                    </span>
                  </div>

                  <div className="lg:col-span-7 max-w-[60ch]">
                    <p className="text-[16px] leading-relaxed text-[#2f3632]">
                      {entry.description}
                    </p>
                    {entry.verificationNote && (
                      <p className="mt-3.5 rounded-[9px] border border-[rgba(16,19,18,0.1)] bg-[#eef0ec]/75 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#444c47]">
                        <span className="font-semibold text-[#101312]">
                          Audit note:{" "}
                        </span>
                        {entry.verificationNote}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
