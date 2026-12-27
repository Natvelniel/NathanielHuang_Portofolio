import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="surface-silver py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28" data-scroll-reveal>
              <h2
                id="about-heading"
                className="display-chapter text-[#101312]"
              >
                About &amp;
                <br />
                Exploration
              </h2>
              <div
                data-draw-rule
                className="mt-6 h-px w-20 bg-[#1c5e4e]"
                aria-hidden="true"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-[#444c47]">
                {profile.degree} · {profile.concentration}
                <br />
                {profile.university}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div data-stagger-group className="space-y-6 max-w-[65ch]">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  data-stagger-item
                  className={
                    index === 0
                      ? "text-xl leading-[1.55] font-medium tracking-[-0.015em] text-[#101312] sm:text-[23px]"
                      : "text-[16px] leading-[1.7] text-[#444c47] sm:text-[17px]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-16 pt-2">
              <div
                data-draw-rule
                className="h-px w-full bg-[rgba(16,19,18,0.18)]"
                aria-hidden="true"
              />
              <div
                data-stagger-group
                className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6"
              >
                {profile.philosophy.map((stage) => (
                  <div
                    key={stage.step}
                    data-stagger-item
                    className="space-y-2 transition-transform duration-[260ms] hover:-translate-y-1"
                  >
                    <span className="block font-mono text-[12px] font-medium tabular-nums text-[#1c5e4e]">
                      {stage.step}
                    </span>
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-[#101312]">
                      {stage.label}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#444c47]">
                      {stage.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
