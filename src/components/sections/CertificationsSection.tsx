import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/content/certifications";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="surface-silver py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-scroll-reveal className="lg:col-span-4">
            <h2
              id="certifications-heading"
              className="text-2xl font-bold tracking-[-0.02em] text-[#101312] sm:text-3xl"
            >
              Certifications
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#444c47]">
              Supporting records verified directly against the original
              certificates. Secondary to project work.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div
              data-draw-rule
              className="h-px w-full bg-[rgba(16,19,18,0.16)]"
              aria-hidden="true"
            />
            <ul data-stagger-group>
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  data-stagger-item
                  className="border-b border-[rgba(16,19,18,0.16)] py-6 transition-colors duration-[220ms] hover:border-[#1c5e4e]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-[58ch]">
                      <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#101312]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-[14px] font-medium text-[#1c5e4e]">
                        {cert.issuer} · {cert.issued}
                      </p>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#444c47]">
                        {cert.details}
                      </p>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-press inline-flex min-h-[44px] items-center gap-1 text-[14px] font-semibold text-[#101312] editorial-link decoration-[#1c5e4e] hover:text-[#1c5e4e]"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="btn-arrow-up h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : cert.credentialId ? (
                        <span className="inline-block font-mono text-[12px] text-[#444c47]">
                          ID: {cert.credentialId}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
