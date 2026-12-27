export function CuriosityInterlude() {
  return (
    <div
      aria-hidden="true"
      className="interlude-bridge relative overflow-hidden border-t border-[rgba(238,240,236,0.1)] py-16 sm:py-22 space-y-4 sm:space-y-6"
    >
      <div className="interlude-ruler absolute left-0 right-0 top-0 opacity-60" />
      <div
        data-interlude-top
        className="flex w-max items-baseline gap-8 px-6 sm:gap-14 sm:px-14"
      >
        <span className="text-[clamp(2.3rem,5.8vw,4.75rem)] font-bold tracking-[-0.035em] text-[#eef0ec]">
          Curious
        </span>
        <span className="serif-soul text-[clamp(2.5rem,6.2vw,5.1rem)] text-[#8ad4bc]">
          to explore
        </span>
        <span className="text-[clamp(2.3rem,5.8vw,4.75rem)] font-bold tracking-[-0.035em] text-[#3a423e]">
          —
        </span>
        <span className="text-[clamp(2.3rem,5.8vw,4.75rem)] font-bold tracking-[-0.035em] text-[#eef0ec]">
          Understand
        </span>
        <span className="serif-soul text-[clamp(2.5rem,6.2vw,5.1rem)] text-[#8ad4bc]">
          to build
        </span>
        <span className="text-[clamp(2.3rem,5.8vw,4.75rem)] font-bold tracking-[-0.035em] text-[#3a423e]">
          —
        </span>
        <span className="text-[clamp(2.3rem,5.8vw,4.75rem)] font-bold tracking-[-0.035em] text-[#eef0ec]">
          Grow
        </span>
      </div>

      <div
        data-interlude-bottom
        className="flex w-max items-baseline gap-8 px-6 sm:gap-14 sm:px-14"
      >
        <span className="serif-soul text-[clamp(2rem,4.6vw,3.9rem)] text-[#b2b8b3]">
          Software Development
        </span>
        <span className="text-[clamp(1.8rem,4vw,3.2rem)] text-[#3a423e]">
          /
        </span>
        <span className="text-[clamp(1.8rem,4.2vw,3.5rem)] font-bold tracking-[-0.03em] text-[#eef0ec]">
          Data Analytics
        </span>
        <span className="text-[clamp(1.8rem,4vw,3.2rem)] text-[#3a423e]">
          /
        </span>
        <span className="serif-soul text-[clamp(2rem,4.6vw,3.9rem)] text-[#8ad4bc]">
          Product Thinking
        </span>
        <span className="text-[clamp(1.8rem,4vw,3.2rem)] text-[#3a423e]">
          /
        </span>
        <span className="text-[clamp(1.8rem,4.2vw,3.5rem)] font-bold tracking-[-0.03em] text-[#eef0ec]">
          Human Curiosity
        </span>
      </div>
      <div className="interlude-ruler absolute bottom-0 left-0 right-0 opacity-75" />
    </div>
  );
}
