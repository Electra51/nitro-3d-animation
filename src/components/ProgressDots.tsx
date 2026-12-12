import type { StoryFrame } from "@/types";

const DOTS: StoryFrame[] = [0, 1, 2];

const DOT_BASE =
  "h-1.5 w-1.5 rounded-[50%] [transition:background-color_0.3s,transform_0.3s]";

export function ProgressDots({ frame }: { frame: StoryFrame }) {
  return (
    <div
      className="absolute top-1/2 right-[max(16px,calc(40*var(--u)))] z-5 grid gap-2.5 transform-[translateY(-50%)] in-[.L-desktop]:hidden in-[.L-tablet]:right-3.5 in-[.L-mobile]:hidden"
      aria-hidden="true"
    >
      {DOTS.map((dot) => (
        <span
          key={dot}
          className={`${DOT_BASE} ${
            dot === frame ? "bg-accent transform-[scale(1.4)]" : "bg-white/25"
          }`}
        />
      ))}
    </div>
  );
}
