import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { certifications } from "@/content/certifications";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="surface-silver sheet-seam-light relative z-10 overflow-x-clip py-24 sm:py-28"
    >
      <span
        data-ambient-word
        aria-hidden="true"
        className="ambient-word right-[-2vw] top-8 text-[rgba(16,19,18,0.03)]"
      >
        RECORD
      </span>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-motion="calm-fade" className="lg:col-span-4">
            <h2
              id="certifications-heading"
              className="text-3xl font-bold tracking-[-0.025em] text-[#101312] sm:text-4xl"
            >
              Certifications
            </h2>
            <p className="mt-3 max-w-[34ch] text-[14.5px] leading-relaxed text-[#444c47]">
              Supporting records verified directly against the original
              certificates. Secondary to shipped project work.
            </p>
          </div>

          <div
            data-stagger-group
            className="lg:col-span-8 flex flex-col gap-4"
          >
            {certifications.map((cert) => (
              <SpotlightCard
                key={cert.title}
                as="div"
                tone="light"
                className="rounded-[14px] border border-[rgba(16,19,18,0.13)] bg-[#f8f9f5] p-6 sm:p-7 transition-colors duration-[220ms] hover:border-[#1c5e4e]"
              >
                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4 max-w-[58ch]">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#101312] text-[#8ad4bc]"
                    >
                      <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.015em] text-[#101312]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] font-medium text-[#1c5e4e]">
                        {cert.issuer} · {cert.issued}
                      </p>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#444c47]">
                        {cert.details}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 pl-14 sm:pl-0 sm:text-right">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="Open"
                        className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-[9px] border border-[rgba(28,94,78,0.3)] bg-[rgba(28,94,78,0.07)] px-4 text-[13px] font-semibold text-[#1c5e4e] hover:bg-[#1c5e4e] hover:text-[#eef0ec]"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="btn-arrow-up h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : cert.credentialId ? (
                      <span className="inline-flex min-h-[36px] items-center rounded-[8px] border border-[rgba(16,19,18,0.12)] bg-[#eef0ec] px-3 font-mono text-[12px] text-[#2f3632]">
                        ID: {cert.credentialId}
                      </span>
                    ) : null}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
