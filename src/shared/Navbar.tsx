"use client";

import Button from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/CloseIcon";
import { MenuIcon } from "@/components/ui/MenuIcon";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;

    hasOpenedRef.current = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onViewportChange = () => {
      if (desktopQuery.matches) setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onViewportChange);
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onViewportChange);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen || !hasOpenedRef.current) return;
    toggleRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  return (
    <header className="absolute inset-x-0 top-0 z-40 pt-8">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-11 w-full max-w-[1745px] items-center justify-between border border-red-500 px-6 sm:px-10 lg:px-7 xl:px-7"
      >
        <a
          href="#home"
          className="sakana-text shrink-0 text-[23.252px] lg:text-[20px] xl:text-[23.252px] leading-none tracking-[-0.6976px] text-brand"
        >
          Nitro
        </a>

        <ul className="hidden items-center gap-[clamp(2rem,7.95vw,153px)] whitespace-nowrap text-base lg:text-[14px] xl:text-[16px] leading-normal text-white lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="transition-colors duration-200 hover:text-brand focus-visible:text-brand focus-visible:outline-none"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button
              variant="accent"
              className="px-4 py-2 text-xs sm:px-6 sm:py-3 sm:text-sm lg:text-[14px] xl:text-base lg:py-2"
            >
              Buy Now
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
            className="flex size-11 items-center justify-center text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Slide drawer (tablet + mobile) */}
      <div
        className={`fixed inset-0 z-50 xl:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        inert={!isOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-[82%] max-w-90 flex-col border-l border-white/10 bg-[#0a0a0a] px-6 pb-8 transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-11 items-center justify-end">
            <button
              ref={closeRef}
              type="button"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
              className="-mr-2 flex size-11 items-center justify-center text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6">
            <ul className="flex flex-col text-[17px] leading-normal text-white">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 transition-colors duration-200 hover:text-brand focus-visible:text-brand focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Phones*/}
          <a
            href="#shop"
            onClick={() => setIsOpen(false)}
            className="mt-auto flex w-full items-center justify-center bg-brand px-8 py-3 text-[16px] leading-normal font-medium text-black transition-colors duration-200 hover:bg-[#f2f800] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:hidden"
          >
            Buy Now
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
