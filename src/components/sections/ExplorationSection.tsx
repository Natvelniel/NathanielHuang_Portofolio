import { explorationTopics } from "@/content/exploration";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

function ExplorationMotif({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 240 44" className="h-9 w-full opacity-45" fill="none" aria-hidden="true">
        <path d="M0 22 Q 30 4, 60 22 T 120 22 T 180 22 T 240 22" stroke="#c8cdd4" strokeWidth="1" />
        <path d="M0 22 Q 30 13, 60 22 T 120 22 T 180 22 T 240 22" stroke="oklch(1 0 0 / 0.28)" strokeWidth="1" strokeDasharray="3 4" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 240 44" className="h-9 w-full opacity-45" fill="none" aria-hidden="true">
        <ellipse cx="120" cy="22" rx="92" ry="15" stroke="oklch(1 0 0 / 0.24)" strokeWidth="1" strokeDasharray="3 4" />
        <ellipse cx="120" cy="22" rx="52" ry="9" stroke="#c8cdd4" strokeWidth="1" />
        <circle cx="120" cy="22" r="2.5" fill="#f5f5f3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 44" className="h-9 w-full opacity-45" fill="none" aria-hidden="true">
      <line x1="16" y1="10" x2="224" y2="10" stroke="oklch(1 0 0 / 0.2)" strokeWidth="1" />
      <line x1="36" y1="22" x2="204" y2="22" stroke="#c8cdd4" strokeWidth="1" />
      <line x1="64" y1="34" x2="176" y2="34" stroke="oklch(1 0 0 / 0.28)" strokeWidth="1" />
    </svg>
  );
}

export function ExplorationSection() {
  return (
    <section
      id="exploration"
      aria-labelledby="exploration-heading"
      className="relative overflow-x-clip scroll-mt-24 pt-24 pb-24 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word left-[-2vw] top-16 text-[oklch(1_0_0/0.026)]"
      >
        BEYOND
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div data-shift-band className="max-w-[58ch] pb-14 lg:pb-16">
          <h2 id="exploration-heading" className="display-chapter text-[#f5f5f3]">
            Beyond{" "}
            <span className="serif-soul text-[1.12em] text-[#c8cdd4]">
              Code
            </span>
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#9299a3] text-pretty">
            Personal intellectual interests outside formal technical
            qualifications, shared openly as curiosity rather than credentials
            or research claims.
          </p>
        </div>

        {/* 3-Speed Staggered Depth Parallax Monograph Plates */}
        <div
          data-shift-band
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {explorationTopics.map((topic, index) => (
            <div
              key={topic.id}
              data-explore-col={index}
              data-aperture-card={index}
              className="will-change-[transform,clip-path]"
            >
              <SpotlightCard
                as="article"
                tone="elevated"
                className="surface-elevated flex h-full flex-col justify-between p-7 sm:p-8"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4 border-b border-[oklch(1_0_0/0.09)] pb-4">
                    <span className="font-mono text-[12px] tabular-nums text-[#c8cdd4]">
                      0{index + 1}
                    </span>
                    <h3 className="text-[14px] font-semibold text-[#f5f5f3]">
                      {topic.title}
                    </h3>
                  </div>

                  <div className="mt-5 border-b border-[oklch(1_0_0/0.07)] pb-4">
                    <ExplorationMotif index={index} />
                  </div>

                  <p className="serif-soul mt-6 text-[28px] leading-[1.24] text-[#f5f5f3] sm:text-[30px] text-pretty">
                    &ldquo;{topic.question}&rdquo;
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.72] text-[#9299a3] text-pretty">
                    {topic.reflection}
                  </p>
                </div>

                {/* Clean editorial typographic list instead of capsule pill spam (R-09/R-11) */}
                <p className="relative z-10 mt-7 border-t border-[oklch(1_0_0/0.09)] pt-4 font-mono text-[12px] text-[#9299a3]">
                  {topic.themes.join(" · ")}
                </p>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
