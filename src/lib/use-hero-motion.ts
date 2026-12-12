"use client";

import gsap from "gsap";
import type { MutableRefObject, RefObject } from "react";
import { useLayoutEffect } from "react";

interface Args {
  stageRef: RefObject<HTMLDivElement | null>;
  reduced: boolean;
  unit: number;
  tRef: MutableRefObject<number>;
}

export function useHeroMotion({ stageRef, reduced, unit, tRef }: Args) {
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const motion = stage?.querySelector<HTMLElement>(".can--hero .can__motion");
    if (!motion) return;

    const perspective = 1600 * unit;

    if (reduced) {
      gsap.set(motion, {
        y: 0,
        rotationX: 0,
        rotationY: 0,
        transformPerspective: perspective,
      });
      return;
    }

    let tiltX = 0;
    let tiltY = 0;
    let targetX = 0;
    let targetY = 0;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * -2;
    };
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }

    const tick = () => {
      tiltX += (targetX - tiltX) * 0.08;
      tiltY += (targetY - tiltY) * 0.08;

      const live = Math.min(1, Math.max(0, 1.6 - tRef.current));
      const float = Math.sin(performance.now() / 650) * 7 * unit * live;

      gsap.set(motion, {
        y: float,
        transformPerspective: perspective,
        rotationX: tiltY * 10 * live,
        rotationY: tiltX * 14 * live,
      });
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      if (finePointer) {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerleave", onPointerLeave);
      }
      gsap.set(motion, { y: 0, rotationX: 0, rotationY: 0 });
    };
  }, [stageRef, reduced, unit, tRef]);
}
