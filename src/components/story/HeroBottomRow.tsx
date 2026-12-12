import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { stageStyle } from "@/lib/stage-style";
import type { FramePositions, StoryFrame } from "@/types";

export function HeroBottomRow({
  positions,
  unit,
  onNavigate,
}: {
  positions: FramePositions;
  unit: number;
  onNavigate: (frame: StoryFrame) => void;
}) {
  return (
    <>
      <p
        className="subtext w-[calc(var(--sw,464)*var(--u))] text-[max(12px,calc(16*var(--u)))] leading-normal uppercase in-[.L-tablet]:text-center in-[.L-mobile]:text-center in-[.L-mobile]:text-[13px] [@media(orientation:landscape)_and_(max-height:520px)]:text-[calc(16*var(--u))] [@media(orientation:landscape)_and_(max-height:520px)_and_(pointer:coarse)]:hidden"
        data-k="subtext"
        style={stageStyle(positions.subtext, unit)}
      >
        <span className="intro-fade">
          Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac.
        </span>
      </p>

      <div
        className="ctas"
        data-k="ctas"
        style={stageStyle(positions.ctas, unit)}
      >
        <span className="intro-fade flex gap-[calc(33*var(--u))]">
          <Button
            variant="light"
            className="in-[.L-mobile]:px-8.5"
            href="#shop"
            onClick={(event) => {
              event.preventDefault();
              onNavigate(2);
            }}
          >
            Buy Now
          </Button>
          <Button
            variant="outline"
            className="in-[.L-mobile]:px-8.5"
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              onNavigate(1);
            }}
          >
            More info
          </Button>
        </span>
      </div>

      <SocialLinks
        className="socials"
        dataK="socials"
        style={stageStyle(positions.socials, unit)}
        intro
      />
    </>
  );
}
