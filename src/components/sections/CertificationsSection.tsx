import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/content/certifications";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative scroll-mt-24 border-t border-[oklch(1_0_0/0.08)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div
          data-shift-band
          data-no-exit="true"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div data-shift-left className="lg:col-span-4">
            <h2
              id="certifications-heading"
              className="text-3xl font-bold tracking-[-0.025em] text-[#f5f5f3]"
            >
              Certifications
            </h2>
            <p className="mt-3 max-w-[36ch] text-[14.5px] leading-relaxed text-[#9299a3] text-pretty">
              Supporting records verified directly against the original
              certificates, secondary to shipped project work.
            </p>
          </div>

          {/* Flat archival rows on ground plane (zero nested boxes or icon squares!) */}
          <ul
            data-shift-right
            className="lg:col-span-8 divide-y divide-[oklch(1_0_0/0.09)] border-y border-[oklch(1_0_0/0.09)]"
          >
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="max-w-[58ch]">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-[#f5f5f3] text-balance">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-[#c8cdd4]">
                    {cert.issuer} · {cert.issued}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#9299a3] text-pretty">
                    {cert.details}
                  </p>
                </div>

                <div className="shrink-0 sm:text-right">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-press inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[oklch(1_0_0/0.16)] ps-4 pe-3.5 text-[13.5px] font-semibold text-[#f5f5f3] hover:bg-[#f5f5f3] hover:text-[#08090a]"
                    >
                      <span>Verify</span>
                      <ArrowUpRight
                        className="btn-arrow-up h-3.5 w-3.5"
                        strokeWidth={2}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    </a>
                  ) : cert.credentialId ? (
                    <span className="inline-flex min-h-[44px] items-center font-mono text-[12.5px] text-[#9299a3]">
                      ID: {cert.credentialId}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
