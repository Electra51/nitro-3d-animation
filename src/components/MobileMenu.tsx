"use client";

import { Button } from "@/components/ui/Button";
import type { StoryFrame } from "@/types";
import { useEffect, useState } from "react";

const MENU_LINKS = [
  { label: "Home", href: "#home", target: 0, delay: "", barDelay: "" },
  {
    label: "Shop",
    href: "#shop",
    target: 2,
    delay: "delay-[50ms]",
    barDelay: "after:delay-[50ms]",
  },
  {
    label: "About",
    href: "#about",
    target: 1,
    delay: "delay-[100ms]",
    barDelay: "after:delay-[100ms]",
  },
  {
    label: "Gallery",
    href: "#shop",
    target: 2,
    delay: "delay-[150ms]",
    barDelay: "after:delay-[150ms]",
  },
  {
    label: "Contact",
    href: "#contact",
    target: null,
    delay: "delay-[200ms]",
    barDelay: "after:delay-[200ms]",
  },
] as const;

const EASE_NITRO = "ease-[cubic-bezier(0.22,0.8,0.24,1)]";

const MENU_LINK_BASE = [
  "text-[clamp(40px,11vw,72px)] leading-[1.1] font-extrabold tracking-[-0.02em] uppercase",
  "self-start",
  "[transition:transform_0.5s_var(--ease),opacity_0.5s,color_0.2s]",
  "relative",
  "after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5",
  "after:origin-left after:bg-accent after:content-['']",
  `after:transition-transform after:duration-500 ${EASE_NITRO}`,
  "hover:text-accent! motion-reduce:[transition:none] motion-reduce:after:transition-none",
].join(" ");

const MENU_LINK_CLOSED = "opacity-0 [transform:translateY(20px)]";
const MENU_LINK_OPEN = "opacity-100 [transform:none]";

export function MobileMenu({
  open,
  rendered,
  onClose,
  onNavigate,
}: {
  open: boolean;
  rendered: boolean;
  onClose: () => void;
  onNavigate: (frame: StoryFrame) => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) {
      const raf = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(raf);
    }

    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const isOpen = open && visible;

  return (
    <div
      className={[
        "fixed inset-0 z-40 flex flex-col justify-center-safe gap-10 overflow-y-auto px-7 pt-24 pb-10",
        "bg-[radial-gradient(120%_80%_at_50%_30%,#1d1d1d,#000_70%)]",
        "[transition:opacity_0.35s] motion-reduce:[transition:none]",
        isOpen ? "opacity-100" : "opacity-0",
      ].join(" ")}
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={open ? undefined : true}
      hidden={!rendered}
      inert={open ? undefined : true}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (!target.closest("a,button")) onClose();
      }}
    >
      <nav className="flex flex-col gap-3" aria-label="Mobile">
        {MENU_LINKS.map((link) => (
          <a
            key={link.label}
            className={[
              MENU_LINK_BASE,
              isOpen ? MENU_LINK_OPEN : MENU_LINK_CLOSED,
              isOpen
                ? `after:transform-[scaleX(1)] ${link.barDelay}`
                : "after:transform-[scaleX(0)]",
              isOpen ? link.delay : "",
            ]
              .filter(Boolean)
              .join(" ")}
            href={link.href}
            onClick={(event) => {
              if (link.target === null) {
                onClose();
                return;
              }

              event.preventDefault();
              onClose();
              onNavigate(link.target);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <Button
        className="self-start"
        href="#shop"
        onClick={(event) => {
          event.preventDefault();
          onClose();
          onNavigate(2);
        }}
      >
        Buy Now
      </Button>
    </div>
  );
}
