import { skillTiers, skillOmissionNote } from "@/content/skills";

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="surface-silver py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-scroll-reveal
          className="flex flex-col gap-5 pb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 id="expertise-heading" className="display-chapter text-[#101312]">
            Expertise
          </h2>
          <p className="max-w-[48ch] text-[15px] leading-relaxed text-[#444c47]">
            Classified honestly by evidence—no arbitrary percentages or skill
            bars. Every item maps to actual repositories, certifications, or
            active study.
          </p>
        </div>

        <div>
          <div
            data-draw-rule
            className="h-px w-full bg-[rgba(16,19,18,0.18)]"
            aria-hidden="true"
          />
          {skillTiers.map((group) => (
            <div key={group.tier}>
              <div className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                <div data-scroll-reveal className="lg:col-span-4">
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#101312]">
                    {group.tier}
                  </h3>
                  <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-[#444c47]">
                    {group.summary}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <ul
                    data-stagger-group
                    className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2"
                  >
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        data-stagger-item
                        className="skill-row border-b border-[rgba(16,19,18,0.12)] pb-4"
                      >
                        <span className="block text-[16px] font-semibold text-[#101312]">
                          {item.name}
                        </span>
                        <span className="mt-1 block text-[14px] text-[#444c47]">
                          {item.context}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                data-draw-rule
                className="h-px w-full bg-[rgba(16,19,18,0.16)]"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[70ch] text-[13px] leading-relaxed text-[#444c47]">
          {skillOmissionNote}
        </p>
      </div>
    </section>
  );
}
