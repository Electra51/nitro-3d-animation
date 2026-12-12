"use client";

import { getFramePositions } from "@/lib/frame-positions";
import { resolveLayout } from "@/lib/layout";
import { scrollToStoryFrame } from "@/lib/scroll-to-frame";
import { useHeroMotion } from "@/lib/use-hero-motion";
import { useIntroAnimation } from "@/lib/use-intro-animation";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useScrollStory } from "@/lib/use-scroll-story";
import type { ProductKey, ResolvedLayout, StoryFrame } from "@/types";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { MobileMenu } from "./MobileMenu";
import { Navbar } from "./Navbar";

import { ProgressDots } from "./ProgressDots";
import { Stage } from "./story/stage";

const FALLBACK_LAYOUT = resolveLayout(1920, 1080);

export function HomePage() {
  const [resolved, setResolved] = useState<ResolvedLayout>(FALLBACK_LAYOUT);
  const [measured, setMeasured] = useState(false);
  const [frame, setFrame] = useState<StoryFrame>(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuRendered, setMenuRendered] = useState(false);
  const [selectedFlavour, setSelectedFlavour] = useState<ProductKey | null>(
    null,
  );

  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const tRef = useRef(0);
  const frameRef = useRef<StoryFrame>(0);
  const menuOpenRef = useRef(false);
  const wasMenuOpen = useRef(false);

  const initialPositions = useMemo(
    () => getFramePositions(resolved, 0),
    [resolved],
  );

  useLayoutEffect(() => {
    let raf = 0;
    const measure = () => {
      const next = resolveLayout(window.innerWidth, window.innerHeight);
      setResolved(next);
      if (next.key === "desktop" && menuOpenRef.current) {
        setMenuOpen(false);
      }
      setMeasured(true);
    };

    measure();
    const onResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };

    window.addEventListener("resize", onResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useLayoutEffect(() => {
    const update = () =>
      setScrolled((previous) => {
        const next = window.scrollY > 10;
        return previous === next ? previous : next;
      });

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    frameRef.current = frame;
  }, [frame]);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const onFrame = useCallback((next: StoryFrame) => {
    setFrame((previous) => (previous === next ? previous : next));
  }, []);

  const onT = useCallback((t: number) => {
    tRef.current = t;
  }, []);

  const initialStoryProgress = useRef<number | null>(null);

  useScrollStory({
    stageRef,
    storyRef,
    resolved,
    reduced,
    onFrame,
    onT,
    initialProgressRef: initialStoryProgress,
  });
  useIntroAnimation({
    stageRef,
    reduced,
    initialProgressRef: initialStoryProgress,
  });
  useHeroMotion({ stageRef, reduced, unit: resolved.unit, tRef });

  const scrollToFrame = useCallback(
    (target: StoryFrame) => {
      scrollToStoryFrame(target, reduced);
    },
    [reduced],
  );

  const selectFlavour = useCallback(
    (product: ProductKey) => {
      if (frameRef.current !== 2) {
        scrollToStoryFrame(2, reduced);
        return;
      }
      setSelectedFlavour(product);
    },
    [reduced],
  );

  const toggleMenu = useCallback(() => {
    if (menuOpen) {
      setMenuOpen(false);
      return;
    }
    setMenuRendered(true);
    setMenuOpen(true);
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (menuOpen) return;

    const timeout = window.setTimeout(() => setMenuRendered(false), 350);
    return () => window.clearTimeout(timeout);
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    const background = [
      document.querySelector<HTMLElement>("main"),
      document.querySelector<HTMLElement>(".nav__logo"),
    ];

    for (const element of background) {
      if (!element) continue;
      if (menuOpen) element.setAttribute("inert", "");
      else element.removeAttribute("inert");
    }

    return () => {
      document.body.classList.remove("menu-open");
      for (const element of background) element?.removeAttribute("inert");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      wasMenuOpen.current = true;
      return;
    }

    if (!wasMenuOpen.current) return;
    wasMenuOpen.current = false;
    document.querySelector<HTMLElement>(".nav__toggle")?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || !menuRendered) return;

    const raf = requestAnimationFrame(() => {
      document.querySelector<HTMLElement>("#menu a")?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [menuOpen, menuRendered]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const toggle = document.querySelector<HTMLElement>(".nav__toggle");
      const menu = document.getElementById("menu");
      const items = menu
        ? Array.from(
            menu.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            ),
          ).filter((element) => element.getClientRects().length > 0)
        : [];
      const focusables = [...(toggle ? [toggle] : []), ...items];

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const index = active ? focusables.indexOf(active) : -1;

      if (index === -1) {
        event.preventDefault();
        first.focus();
        return;
      }
      if (event.shiftKey && index === 0) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && index === focusables.length - 1) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const style = { "--u": `${resolved.unit}px` } as CSSProperties;

  return (
    <div
      className={`nitro-app L-${resolved.key}${frame === 2 ? " is-shop" : ""}`}
      style={style}
      data-layout={resolved.key}
      data-measured={measured ? "true" : "false"}
      data-frame={frame}
    >
      {/*for accessibility */}
      <a
        className="skip-link"
        href="#shop"
        onClick={(event) => {
          event.preventDefault();
          scrollToFrame(2);
        }}
      >
        Skip to flavours
      </a>

      <Navbar
        frame={frame}
        scrolled={scrolled}
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        onNavigate={scrollToFrame}
      />
      <MobileMenu
        open={menuOpen}
        rendered={menuRendered}
        onClose={closeMenu}
        onNavigate={scrollToFrame}
      />

      <main>
        <section className="story" aria-label="Nitro" ref={storyRef}>
          <span className="anchor" id="home" />
          <span className="anchor" id="about" />
          <span className="anchor" id="shop" />
          <div className="pin">
            <Stage
              positions={initialPositions}
              frame={frame}
              unit={resolved.unit}
              isMobile={resolved.key === "mobile"}
              selectedFlavour={selectedFlavour}
              onSelectFlavour={selectFlavour}
              onNavigate={scrollToFrame}
              stageRef={stageRef}
            />
            <ProgressDots frame={frame} />
          </div>
        </section>
      </main>
    </div>
  );
}
