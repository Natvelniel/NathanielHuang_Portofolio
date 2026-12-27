import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="surface-basalt flex min-h-[75vh] items-center pt-[72px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-14">
        <p className="font-mono text-[13px] text-[#8ad4bc]">404</p>
        <h1 className="display-chapter mt-3 text-[#eef0ec]">
          Page not found.
        </h1>
        <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-[#b2b8b3]">
          The route you requested does not exist in this portfolio. Head back to
          the homepage or open either verified project case study.
        </p>
        <div className="mt-8 flex flex-wrap gap-5">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 bg-[#eef0ec] px-6 py-3 text-[15px] font-semibold text-[#101312] hover:bg-[#8ad4bc]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
