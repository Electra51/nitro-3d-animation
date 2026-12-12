import { PRODUCTS } from "@/lib/products";
import {
  stageFrameStyle,
  stageScrollStyle,
  stageStyle,
} from "@/lib/stage-style";
import type {
  FlavourKey,
  FramePositions,
  ProductKey,
  StoryFrame,
} from "@/types";
import { memo, type RefObject } from "react";

import { AboutLeftCard } from "./AboutLeftCard";
import { FlavourCan } from "./FlavourCan";
import { HeroBottomRow } from "./HeroBottomRow";
import { HeroCan } from "./HeroCan";
import { ProductInfo } from "./ProductInfo";
import { Shadows } from "./shadows";
import { Tagline } from "./Tagline";

const FLAVOURS: readonly FlavourKey[] = ["eng", "red", "sky", "blue"];
const PRODUCTS_ORDER: readonly ProductKey[] = [
  "eng",
  "red",
  "green",
  "sky",
  "blue",
];

const CAN_IMAGES: Record<
  FlavourKey,
  { src: string; width: number; height: number }
> = {
  eng: { src: "/assets/img/can-eng.webp", width: 335, height: 884 },
  red: { src: "/assets/img/can-red.webp", width: 396, height: 1044 },
  sky: { src: "/assets/img/can-sky.webp", width: 396, height: 1044 },
  blue: { src: "/assets/img/can-blue.webp", width: 335, height: 884 },
};

interface StageProps {
  positions: FramePositions;
  frame: StoryFrame;
  unit: number;
  isMobile: boolean;
  selectedFlavour: ProductKey | null;
  onSelectFlavour: (product: ProductKey) => void;
  onNavigate: (frame: StoryFrame) => void;
  stageRef: RefObject<HTMLDivElement | null>;
}

export const Stage = memo(function Stage({
  positions,
  frame,
  unit,
  isMobile,
  selectedFlavour,
  onSelectFlavour,
  onNavigate,
  stageRef,
}: StageProps) {
  const hero = positions["hero-can"];

  return (
    <div className="stage" id="stage" ref={stageRef}>
      <h1
        className="wordmark [font-family:var(--display)] bg-[radial-gradient(ellipse_52%_58%_at_54%_76%,#7d8000_0%,#aeb300_50%,#e0e600_100%)] bg-clip-text text-[min(calc(var(--wm,568.386)*var(--u)),30.3vw)] leading-none font-extrabold tracking-[-0.022em] whitespace-nowrap pr-[0.06em] text-accent uppercase [-webkit-text-fill-color:transparent]"
        data-k="wordmark"
        style={stageStyle(positions.wordmark, unit)}
      >
        <span className="intro-rise inline-block bg-clip-text [background:inherit]">
          Nitro
        </span>
      </h1>

      <AboutLeftCard style={stageStyle(positions.aboutLeftImage, unit)} />
      <Shadows positions={positions} unit={unit} />
      {FLAVOURS.map((key) => {
        const can = CAN_IMAGES[key];
        const product = PRODUCTS[key];
        return (
          <FlavourCan
            key={key}
            product={key}
            name={product.name}
            price={product.price}
            image={can.src}
            imageWidth={can.width}
            imageHeight={can.height}
            tabIndex={frame === 2 ? 0 : -1}
            active={selectedFlavour === key}
            style={stageStyle(positions[`can-${key}`], unit)}
            onSelect={onSelectFlavour}
          />
        );
      })}
      <HeroCan
        scrollStyle={stageScrollStyle(hero, unit)}
        frameStyle={stageFrameStyle(hero)}
        labelOpacity={positions["hero-label"].opacity ?? 1}
        active={selectedFlavour === "green"}
        onSelect={onSelectFlavour}
      />
      <Tagline style={stageStyle(positions.tagline, unit)} />
      {PRODUCTS_ORDER.map((key) => {
        const displayProduct =
          key === "green" && isMobile ? (selectedFlavour ?? "green") : key;
        const active =
          key === "green"
            ? isMobile
              ? selectedFlavour !== null
              : selectedFlavour === "green"
            : selectedFlavour === key;

        return (
          <ProductInfo
            key={key}
            product={key}
            displayProduct={displayProduct}
            featured={key === "green"}
            active={active}
            style={stageStyle(positions[`info-${key}`], unit)}
          />
        );
      })}
      <p
        className="hint"
        data-k="hint"
        style={stageStyle(positions.hint, unit)}
      >
        Tap a can to see each flavour
      </p>
      <HeroBottomRow
        positions={positions}
        unit={unit}
        onNavigate={onNavigate}
      />
    </div>
  );
});
