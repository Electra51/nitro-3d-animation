export type LayoutKey = "desktop" | "tablet" | "mobile";

export type BottomAnchor = "tl" | "c";

export type Anchor = "c" | "tl" | "tr" | "o";
export type AxisAnchor = "c" | "l" | "r";

export type ProductKey = "eng" | "red" | "green" | "sky" | "blue";
export type FlavourKey = Exclude<ProductKey, "green">;

export interface Vec2 {
  x: number;
  y: number;
}

export type Point = readonly [number, number];

export interface TrackState extends Partial<Vec2> {
  s?: number;
  r?: number;
  o?: number;
}

export interface LayoutSpec {
  W: number;
  H: number;
  wordmark: Point;
  heroCan: readonly [TrackState, TrackState];
  aboutLeftImage: readonly [number, number, number, number];
  tagline: readonly [Point, Point, Point];
  subtext: Point;
  ctas: Point;
  socials: Point;
  bottomAnchor: BottomAnchor;
  cans: Readonly<Record<ProductKey, readonly [number, number, number]>>;
  infoDx: Readonly<Partial<Record<ProductKey, number>>>;
  infoGap: number;
  infoGapGreen: number;
}

export interface ResolvedLayout {
  key: LayoutKey;
  spec: LayoutSpec;
  width: number;
  height: number;

  unit: number;

  extraX: number;

  extraY: number;
}

export interface Product {
  name: string;
  price: string;
  shadow?: "sm" | "md";
}

export type StoryFrame = 0 | 1 | 2;

export type RenderAnchor = "c" | "tl" | "tr";

export type TrackKey =
  | "wordmark"
  | "aboutLeftImage"
  | "hero-can"
  | "hero-label"
  | "tagline"
  | "subtext"
  | "ctas"
  | "socials"
  | "glow"
  | "hint"
  | `can-${FlavourKey}`
  | `shadow-${FlavourKey}`
  | `info-${ProductKey}`;

export interface PositionedElement {
  x: number;
  y: number;
  anchor: RenderAnchor;
  scale?: number;
  rotation?: number;
  opacity?: number;

  width?: number;
}

export type FramePositions = Record<TrackKey, PositionedElement>;

export type TrackStates = Record<
  TrackKey,
  [PositionedElement, PositionedElement, PositionedElement]
>;
