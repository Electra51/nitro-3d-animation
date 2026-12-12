import type { CSSProperties } from "react";

const WORD = "block h-[var(--tl,0.815em)]";

export function Tagline({ style }: { style: CSSProperties }) {
  return (
    <h2
      className="[font-family:var(--display)] flex flex-col text-[calc(var(--tg,185)*var(--u))] leading-(--tl,0.815em) font-extrabold tracking-[-0.045em] whitespace-nowrap text-accent uppercase pointer-events-none"
      data-k="tagline"
      style={style}
    >
      <span className={WORD}>Since</span>
      <span className={WORD}>2002</span>
      <span className={WORD}>Prod</span>
      <span className={WORD}>ucing</span>
      <span className="sr-only">Since 2002 producing</span>
    </h2>
  );
}
