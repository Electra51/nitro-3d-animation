import { Button } from "@/components/ui/Button";
import type { StoryFrame } from "@/types";

const NAV_LINKS = [
  { label: "Home", href: "#home", target: 0, current: 0 },
  { label: "Shop", href: "#shop", target: 2, current: 2 },
  { label: "About", href: "#about", target: 1, current: 1 },
  { label: "Gallery", href: "#shop", target: 2, current: null },
  { label: "Contact", href: "#contact", target: null, current: null },
] as const;

const EASE_NITRO = "ease-[cubic-bezier(0.22,0.8,0.24,1)]";

const COMPACT =
  "[.L-tablet_&]:[--u:1px] [.L-mobile_&]:[--u:1px] [.L-tablet_&]:px-5 [.L-mobile_&]:px-5 [.L-tablet_&]:py-3.5 [.L-mobile_&]:py-3.5";

const LINK_BASE = [
  "relative py-0.5 text-[max(16px,calc(16*var(--u)))]",
  "after:absolute after:-bottom-0.5 after:left-0 after:right-0 after:h-0.5",
  "after:origin-left after:bg-accent after:content-['']",
  `after:transition-transform after:duration-300 ${EASE_NITRO}`,
  "hover:after:[transform:scaleX(1)]",
  "focus-visible:after:[transform:scaleX(1)]",
].join(" ");

export function Navbar({
  frame,
  scrolled,
  menuOpen,
  onToggleMenu,
  onNavigate,
}: {
  frame: StoryFrame;
  scrolled: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigate: (frame: StoryFrame) => void;
}) {
  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 flex items-center justify-between",
        "px-[max(20px,calc(88*var(--u)))]",
        "transition-[background-color,padding,backdrop-filter] duration-350",
        COMPACT,
        scrolled
          ? "bg-black/55 py-[max(12px,calc(18*var(--u)))] backdrop-blur-[14px]"
          : "py-[max(32px,calc(14*var(--u)))]",
      ].join(" ")}
      id="nav"
    >
      <a
        className="nav__logo [font-family:var(--display)] text-[max(23.25px,calc(20*var(--u)))] leading-none font-extrabold tracking-[-0.03em] text-accent! uppercase"
        href="#home"
        aria-label="Nitro home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate(0);
        }}
      >
        Nitro
      </a>

      <nav
        className="absolute left-1/2 flex w-[calc(848*var(--u))] min-w-115 -translate-x-1/2 justify-between in-[.L-tablet]:hidden in-[.L-mobile]:hidden"
        aria-label="Primary"
      >
        {NAV_LINKS.map((link) =>
          link.target === null ? (
            <a
              key={link.label}
              className={`${LINK_BASE} after:transform-[scaleX(0)]`}
              href={link.href}
            >
              {link.label}
            </a>
          ) : (
            <a
              key={link.label}
              href={link.href}
              className={`${LINK_BASE} ${
                link.current === frame
                  ? "text-accent after:transform-[scaleX(1)]"
                  : "after:transform-[scaleX(0)]"
              }`}
              aria-current={link.current === frame ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(link.target);
              }}
            >
              {link.label}
            </a>
          ),
        )}
      </nav>

      <Button
        className="nav__cta in-[.L-tablet]:hidden in-[.L-mobile]:hidden"
        href="#shop"
        onClick={(event) => {
          event.preventDefault();
          onNavigate(2);
        }}
      >
        Buy Now
      </Button>

      <button
        className="nav__toggle relative hidden h-11 w-11 in-[.L-tablet]:block in-[.L-mobile]:block"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="menu"
        aria-haspopup="dialog"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={onToggleMenu}
      >
        <span
          className={[
            "absolute right-2.75 left-2.75 h-0.5 bg-white",
            `transition-[transform,top] duration-300 ${EASE_NITRO}`,
            menuOpen ? "top-5.25 transform-[rotate(45deg)]" : "top-4.25",
          ].join(" ")}
        />
        <span
          className={[
            "absolute right-2.75 left-2.75 h-0.5 bg-white",
            `transition-[transform,top] duration-300 ${EASE_NITRO}`,
            menuOpen ? "top-5.25 transform-[rotate(-45deg)]" : "top-6.25",
          ].join(" ")}
        />
      </button>
    </header>
  );
}
