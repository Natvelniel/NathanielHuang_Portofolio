export function VectaArchitectureDiagram() {
  const nodes = [
    {
      label: "Inputs & Discovery",
      detail:
        "6 native Rust portals (JobStreet, LinkedIn, Kalibrr, Dealls, Karirhub, Remotive) + PDF CV import",
    },
    {
      label: "Pure-Rust Intelligence",
      detail:
        "vecta-taxonomy (23 domains · 917 skills · 238 roles) + vecta-neural (INT8 offline embeddings)",
    },
    {
      label: "Local Persistence",
      detail:
        "SQLite WAL (migrations 001–009) storing jobs, match scores, master CV & application pipeline",
    },
    {
      label: "Outputs & Optional AI",
      detail:
        "Embedded Typst ATS PDF export + local roadmap & STAR prep (+ optional BYOK Gemini API)",
    },
  ];

  return (
    <div
      data-vecta-diagram
      className="bg-[#171c1a] p-6 sm:p-8 border border-[rgba(238,240,236,0.12)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[rgba(238,240,236,0.12)] pb-5">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/vecta/app-icon.png"
            alt="Vecta application icon"
            className="h-10 w-10 object-contain transition-transform duration-[320ms] hover:scale-105"
          />
          <div>
            <p className="text-[15px] font-semibold text-[#eef0ec]">
              Vecta Core Architecture
            </p>
            <p className="font-mono text-[12px] text-[#8ad4bc]">
              Tauri 2 · Rust · Vue 3 · v0.5.2
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-[12px] text-[#8f9891]">
          MIT License
        </span>
      </div>

      <ol className="mt-6 space-y-2">
        {nodes.map((node, index) => (
          <li
            key={node.label}
            data-vecta-node
            className="group flex items-start gap-4 border-b border-[rgba(238,240,236,0.08)] px-2 py-3 transition-colors duration-[220ms] hover:bg-[#1e2522] last:border-b-0"
          >
            <span className="font-mono text-[12px] font-medium tabular-nums text-[#8ad4bc] pt-0.5 shrink-0 transition-transform duration-[220ms] group-hover:translate-x-0.5">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-[15px] font-semibold text-[#eef0ec]">
                {node.label}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#b2b8b3]">
                {node.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 border-t border-[rgba(238,240,236,0.12)] pt-4 text-[12px] leading-relaxed text-[#8f9891]">
        Verified source architecture schematic. Real desktop &amp; Android UI screenshots are pending owner upload and intentionally not fabricated.
      </p>
    </div>
  );
}
