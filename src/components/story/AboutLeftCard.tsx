import Image from "next/image";
import type { CSSProperties } from "react";

export function AboutLeftCard({ style }: { style: CSSProperties }) {
  return (
    <figure
      className="aspect-884/920 w-[calc(var(--aw,884)*var(--u))] overflow-hidden rounded-[calc(40*var(--u))] bg-white"
      data-k="aboutLeftImage"
      style={style}
    >
      <Image
        className="h-full w-full object-cover"
        src="/assets/img/about.webp"
        alt="Footballer dribbling a ball in black and white"
        width={1024}
        height={1009}
        sizes="(max-width: 639px) 360px, (max-width: 1099px) 540px, 884px"
        loading="lazy"
        unoptimized
      />
    </figure>
  );
}
