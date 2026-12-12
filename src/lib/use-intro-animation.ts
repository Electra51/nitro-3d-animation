"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import type { RefObject } from "react";
import { useLayoutEffect } from "react";

interface Args {
  stageRef: RefObject<HTMLDivElement | null>;
  reduced: boolean;
  initialProgressRef?: { current: number | null };
}

export function useIntroAnimation({
  stageRef,
  reduced,
  initialProgressRef,
}: Args) {
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const rise = stage.querySelector<HTMLElement>(".wordmark .intro-rise");
    const can = stage.querySelector<HTMLElement>(".can__intro");
    const subtext = stage.querySelector<HTMLElement>(".subtext .intro-fade");
    const ctas = stage.querySelector<HTMLElement>(".ctas > .intro-fade");
    const socials = Array.from(
      stage.querySelectorAll<HTMLElement>(".socials > li.intro-fade"),
    );

    const targets = [rise, can, subtext, ctas, ...socials].filter(
      (target): target is HTMLElement => target !== null,
    );

    if (targets.length === 0) return;

    const initialProgress = initialProgressRef?.current ?? null;
    const restoredScroll =
      window.scrollY > 1 || (initialProgress !== null && initialProgress > 0.02);

    if (reduced || restoredScroll) {
      gsap.set(targets, {
        opacity: 1,
        y: 0,
        yPercent: 0,
        rotation: 0,
        scale: 1,
        skewX: 0,
      });
      return;
    }

    gsap.registerPlugin(CustomEase);
    const ease = CustomEase.create("nitro", "M0,0 C0.22,0.8 0.24,1 1,1");

    if (rise) gsap.set(rise, { opacity: 0, yPercent: 18, skewX: -6 });
    if (can) {
      gsap.set(can, {
        opacity: 0,
        yPercent: 70,
        rotation: -14,
        scale: 0.86,
      });
    }
    const fades = [subtext, ctas, ...socials].filter(
      (target): target is HTMLElement => target !== null,
    );
    gsap.set(fades, { opacity: 0, y: 14 });

    const timeline = gsap.timeline({ paused: true });
    if (rise) {
      timeline.to(
        rise,
        {
          opacity: 1,
          yPercent: 0,
          skewX: 0,
          duration: 1.1,
          ease,
        },
        0,
      );
    }
    if (can) {
      timeline.to(
        can,
        {
          opacity: 1,
          yPercent: 0,
          rotation: 0,
          scale: 1,
          duration: 1.4,
          ease,
        },
        0.15,
      );
    }

    const fadeDelays = [0.55, 0.55, 0.55, 0.62, 0.69, 0.76];
    const fadeTargets = [subtext, ctas, ...socials].filter(
      (target): target is HTMLElement => target !== null,
    );
    fadeTargets.forEach((target, index) => {
      timeline.to(
        target,
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease,
        },
        fadeDelays[index] ?? 0.55,
      );
    });

    let cancelled = false;
    let timeout = 0;
    const start = () => {
      if (!cancelled) timeline.play(0);
    };
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([
      fonts,
      new Promise<void>((resolve) => {
        timeout = window.setTimeout(resolve, 1200);
      }),
    ]).then(start);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      timeline.kill();
    };
  }, [stageRef, reduced, initialProgressRef]);
}
