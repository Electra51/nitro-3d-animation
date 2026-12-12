import type { StoryFrame } from "../types";

export const FRAME_SCROLL_RATIOS = [0, 0.5, 0.97] as const;

export function scrollToStoryFrame(target: StoryFrame, reduced: boolean) {
  const story = document.querySelector<HTMLElement>(".story");
  if (!story) return;

  const range = story.offsetHeight - window.innerHeight;
  const top =
    story.getBoundingClientRect().top +
    window.scrollY +
    FRAME_SCROLL_RATIOS[target] * range;

  window.scrollTo({
    top,
    behavior: reduced ? "auto" : "smooth",
  });
}
