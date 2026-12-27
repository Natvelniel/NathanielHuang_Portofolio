import { experienceEntries } from "@/content/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="surface-silver-muted py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-scroll-reveal
          className="flex flex-col gap-5 pb-14 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2
            id="experience-heading"
            className="display-chapter text-[#101312]"
          >
            Experience &amp;
            <br />
            Leadership
          </h2>
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-[#444c47]">
            Organizational work listed chronologically, distinguishing direct
            leadership roles from non-operational Steering Committee oversight.
          </p>
        </div>

        <div className="relative">
          {/* Static spine track + scrubbed verdigris progress spine */}
          <div
            className="hidden md:block absolute left-[144px] top-0 bottom-0 w-px bg-[rgba(16,19,18,0.16)]"
            aria-hidden="true"
          />
          <div
            data-experience-spine
            className="hidden md:block absolute left-[144px] top-0 bottom-0 w-[2px] -ml-[0.5px] bg-[#1c5e4e]"
            aria-hidden="true"
          />

          <div
            data-draw-rule
            className="h-px w-full bg-[rgba(16,19,18,0.16)]"
            aria-hidden="true"
          />

          <ol>
            {experienceEntries.map((entry) => (
              <li
                key={`${entry.organization}-${entry.role}`}
                data-scroll-reveal
                className="relative grid grid-cols-1 gap-4 border-b border-[rgba(16,19,18,0.16)] py-9 md:grid-cols-[120px_1fr] md:gap-12"
              >
                {/* Animated milestone dot on desktop spine */}
                <span
                  data-timeline-dot
                  data-active="false"
                  aria-hidden="true"
                  className="timeline-dot hidden md:block absolute left-[144px] top-[42px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#444c47] bg-[#e1e5df]"
                />

                <div className="font-mono text-[13px] font-medium tabular-nums text-[#1c5e4e]">
                  {entry.period}
                </div>

                <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-5">
                    <h3 className="text-xl font-bold tracking-[-0.015em] text-[#101312]">
                      {entry.organization}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-[#101312]">
                      {entry.role}
                    </p>
                    <p className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#1c5e4e]">
                      {entry.authorityType}
                    </p>
                  </div>

                  <div className="lg:col-span-7 max-w-[60ch]">
                    <p className="text-[16px] leading-relaxed text-[#444c47]">
                      {entry.description}
                    </p>
                    {entry.verificationNote && (
                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#444c47]/90">
                        Note: {entry.verificationNote}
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
