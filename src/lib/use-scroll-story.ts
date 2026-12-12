"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { useLayoutEffect } from "react";
import type {
  PositionedElement,
  RenderAnchor,
  ResolvedLayout,
  StoryFrame,
  TrackKey,
} from "../types";
import { SCROLL_SCRUB } from "./constants";
import { getTrackStates } from "./frame-positions";
import { getTrackWindows } from "./track-windows";

const SEGMENT_START = [8, 58] as const;
const SEGMENT_LENGTH = 34;
const TOTAL_UNITS = 100;

export function tAtTimelineTime(time: number): number {
  if (time <= 8) return 0;
  if (time < 42) return (time - 8) / SEGMENT_LENGTH;
  if (time <= 58) return 1;
  if (time < 92) return 1 + (time - 58) / SEGMENT_LENGTH;
  return 2;
}

interface Args {
  stageRef: RefObject<HTMLDivElement | null>;
  storyRef: RefObject<HTMLElement | null>;
  resolved: ResolvedLayout;
  reduced: boolean;
  onFrame: (frame: StoryFrame) => void;
  onT: (t: number) => void;
  initialProgressRef?: { current: number | null };
}

const anchorProps = (anchor: RenderAnchor) =>
  anchor === "c"
    ? { xPercent: -50, yPercent: -50 }
    : anchor === "tr"
      ? { xPercent: -100, yPercent: 0 }
      : { xPercent: 0, yPercent: 0 };

export function useScrollStory({
  stageRef,
  storyRef,
  resolved,
  reduced,
  onFrame,
  onT,
  initialProgressRef,
}: Args) {
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const story = storyRef.current;
    if (!stage || !story) return;

    gsap.registerPlugin(ScrollTrigger);

    const unit = resolved.unit;
    const states = getTrackStates(resolved);
    const elements = new Map<string, HTMLElement>();

    stage.querySelectorAll<HTMLElement>("[data-k]").forEach((element) => {
      const key = element.dataset.k;
      if (key) elements.set(key, element);
    });

    const hero = elements.get("hero-can");
    const heroFrame = hero?.querySelector<HTMLElement>(".can__frame");
    if (!hero || !heroFrame) return;

    const px = (value: number) => value * unit;
    const baseProps = (position: PositionedElement) => ({
      x: px(position.x),
      y: px(position.y),
      rotation: position.rotation ?? 0,
      scale: position.scale ?? 1,
      opacity: position.opacity ?? 1,
    });

    for (const key of Object.keys(states) as TrackKey[]) {
      const [state0] = states[key];

      if (key === "hero-can") {
        gsap.set(hero, {
          ...anchorProps(state0.anchor),
          x: px(state0.x),
          y: px(state0.y),
          rotation: 0,
          scale: 1,
          opacity: 1,
        });
        gsap.set(heroFrame, {
          rotation: state0.rotation ?? 0,
          scale: state0.scale ?? 1,
        });
        continue;
      }

      const element = elements.get(key);
      if (!element) continue;

      if (key === "hero-label") {
        gsap.set(element, { opacity: state0.opacity ?? 1 });
        continue;
      }

      gsap.set(element, {
        ...anchorProps(state0.anchor),
        ...baseProps(state0),
        ...(state0.width !== undefined ? { width: px(state0.width) } : {}),
      });
    }

    const timeline = gsap.timeline({ paused: true });

    const addTween = (
      target: gsap.TweenTarget,
      from: gsap.TweenVars,
      to: gsap.TweenVars,
      key: TrackKey,
      segment: 0 | 1,
    ) => {
      const [w0, w1] = getTrackWindows(key)[segment];
      const duration = (w1 - w0) * SEGMENT_LENGTH;
      if (duration <= 0) return;

      const start = SEGMENT_START[segment] + w0 * SEGMENT_LENGTH;
      timeline.fromTo(
        target,
        from,
        {
          ...to,
          duration,
          ease: "power2.inOut",
          immediateRender: false,
        },
        start,
      );
    };

    for (const key of Object.keys(states) as TrackKey[]) {
      const [state0, state1, state2] = states[key];

      if (key === "hero-can") {
        addTween(
          hero,
          { x: px(state0.x), y: px(state0.y) },
          { x: px(state1.x), y: px(state1.y) },
          key,
          0,
        );
        addTween(
          hero,
          { x: px(state1.x), y: px(state1.y) },
          { x: px(state2.x), y: px(state2.y) },
          key,
          1,
        );
        addTween(
          heroFrame,
          {
            rotation: state0.rotation ?? 0,
            scale: state0.scale ?? 1,
          },
          {
            rotation: state1.rotation ?? 0,
            scale: state1.scale ?? 1,
          },
          key,
          0,
        );
        addTween(
          heroFrame,
          {
            rotation: state1.rotation ?? 0,
            scale: state1.scale ?? 1,
          },
          {
            rotation: state2.rotation ?? 0,
            scale: state2.scale ?? 1,
          },
          key,
          1,
        );
        continue;
      }

      const element = elements.get(key);
      if (!element) continue;

      if (key === "hero-label") {
        addTween(
          element,
          { opacity: state0.opacity ?? 1 },
          { opacity: state1.opacity ?? 1 },
          key,
          0,
        );
        addTween(
          element,
          { opacity: state1.opacity ?? 1 },
          { opacity: state2.opacity ?? 1 },
          key,
          1,
        );
        continue;
      }

      addTween(element, baseProps(state0), baseProps(state1), key, 0);
      addTween(element, baseProps(state1), baseProps(state2), key, 1);
    }

    timeline.to(
      { hold: 0 },
      { hold: 1, duration: TOTAL_UNITS - 92, ease: "none" },
      92,
    );

    let lastFrame: StoryFrame | -1 = -1;
    const update = () => {
      const t = tAtTimelineTime(timeline.time());
      onT(t);

      const frame = Math.round(t) as StoryFrame;
      if (frame !== lastFrame) {
        lastFrame = frame;
        onFrame(frame);
      }
    };
    timeline.eventCallback("onUpdate", update);

    const trigger = ScrollTrigger.create({
      trigger: story,
      start: "top top",
      end: "bottom bottom",
      scrub: reduced ? true : SCROLL_SCRUB,
      animation: timeline,
      invalidateOnRefresh: true,
    });

    const resync = () => {
      ScrollTrigger.refresh();
      update();
    };

    resync();

    const raf = requestAnimationFrame(resync);
    window.addEventListener("load", resync);
    window.addEventListener("pageshow", resync);

    if (initialProgressRef && initialProgressRef.current === null) {
      initialProgressRef.current = tAtTimelineTime(timeline.time());
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", resync);
      window.removeEventListener("pageshow", resync);
      trigger.kill();
      timeline.kill();
    };
  }, [stageRef, storyRef, resolved, reduced, onFrame, onT, initialProgressRef]);
}
