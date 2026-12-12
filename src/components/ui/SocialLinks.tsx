"use client";

import type { CSSProperties } from "react";

const SOCIALS = [
  {
    label: "Facebook",
    file: "facebook",
    width: 24,
    height: 24,
    icon:
      "w-[max(20px,calc(24*var(--u)))] " +
      "[@media(orientation:landscape)_and_(max-height:520px)]:w-4",
  },
  {
    label: "Instagram",
    file: "instagram",
    width: 20,
    height: 20,
    icon:
      "w-[max(17px,calc(20*var(--u)))] " +
      "[@media(orientation:landscape)_and_(max-height:520px)]:w-3.5",
  },
  {
    label: "X",
    file: "x",
    width: 18,
    height: 20,
    icon:
      "w-[max(15px,calc(18.25*var(--u)))] " +
      "[@media(orientation:landscape)_and_(max-height:520px)]:w-[13px]",
  },
  {
    label: "LinkedIn",
    file: "linkedin",
    width: 24,
    height: 24,
    icon:
      "w-[max(20px,calc(24*var(--u)))] " +
      "[@media(orientation:landscape)_and_(max-height:520px)]:w-4",
  },
] as const;

const ANCHOR_CLASS = [
  "group grid size-[max(36px,calc(42*var(--u)))] place-items-center rounded-full border border-accent",
  "[transition:background-color_0.25s,transform_0.25s_var(--ease)]",
  "hover:bg-accent hover:[transform:translateY(-2px)] motion-reduce:transition-none",
  "[@media(orientation:landscape)_and_(max-height:520px)]:size-8",
].join(" ");

interface SocialLinksProps {
  className?: string;
  label?: string;
  style?: CSSProperties;
  dataK?: string;
  intro?: boolean;
}

/* eslint-disable @next/next/no-img-element */
export function SocialLinks({
  className = "socials",
  label = "Social media",
  style,
  dataK,
  intro = false,
}: SocialLinksProps) {
  return (
    <ul
      className={`${className} flex gap-[calc(32*var(--u))]`}
      aria-label={label}
      style={style}
      data-k={dataK}
    >
      {SOCIALS.map((social) => (
        <li key={social.label} className={intro ? "intro-fade" : undefined}>
          <a
            className={ANCHOR_CLASS}
            href="#"
            aria-label={social.label}
            onClick={(event) => event.preventDefault()}
          >
            <img
              src={`/assets/icons/${social.file}.svg`}
              alt=""
              width={social.width}
              height={social.height}
              className={`h-auto group-hover:brightness-0 ${social.icon}`}
              decoding="async"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
