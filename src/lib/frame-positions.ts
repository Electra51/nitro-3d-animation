import type {
  FlavourKey,
  FramePositions,
  PositionedElement,
  RenderAnchor,
  ResolvedLayout,
  StoryFrame,
  TrackKey,
  TrackStates,
} from "../types";
import { BASE_CAN_HEIGHT, BASE_CAN_WIDTH } from "./constants";

const FLAVOURS: readonly FlavourKey[] = ["eng", "red", "sky", "blue"];

export function getTrackStates(resolved: ResolvedLayout): TrackStates {
  const { spec, extraX, extraY } = resolved;
  const off = spec.H + 260; // original `off`
  const lift = spec.H + 140; // bottom-row lift

  const place = (
    x: number,
    y: number,
    anchor: RenderAnchor,
    ax: "c" | "l" | "r",
  ): Pick<PositionedElement, "x" | "y" | "anchor"> => ({
    x: x + (ax === "r" ? extraX : ax === "c" ? extraX / 2 : 0),
    y: y + extraY / 2,
    anchor,
  });

  const [gcx, gb, gs] = spec.cans.green;
  const gix = gcx + (spec.infoDx.green ?? 0);
  const giy = gb + spec.infoGapGreen;

  const states = {} as TrackStates;

  const wordmark0: PositionedElement = {
    ...place(spec.wordmark[0], spec.wordmark[1], "c", "c"),
    opacity: 1,
  };
  const wordmark1: PositionedElement = {
    ...place(spec.wordmark[0], spec.wordmark[1] - spec.H - 120, "c", "c"),
    opacity: 1,
  };
  states.wordmark = [wordmark0, wordmark1, { ...wordmark1 }];

  // Desktop: image and tagline span the same centered width as the navbar.
  const aboutXAxis: "c" | "l" = resolved.key === "desktop" ? "c" : "l";
  states.aboutLeftImage = ([0, 1, 2] as const).map((frame) => ({
    ...place(
      spec.aboutLeftImage[0],
      spec.aboutLeftImage[1 + frame],
      "tl",
      aboutXAxis,
    ),
    opacity: 1,
  })) as TrackStates["aboutLeftImage"];

  const heroFinal = {
    x: gcx,
    y: gb - (BASE_CAN_HEIGHT * gs) / 2,
    s: gs,
    r: 0,
  };
  states["hero-can"] = [spec.heroCan[0], spec.heroCan[1], heroFinal].map(
    (state) => ({
      ...place(state.x ?? 0, state.y ?? 0, "c", "c"),
      scale: state.s ?? 1,
      rotation: state.r ?? 0,
      opacity: 1,
    }),
  ) as TrackStates["hero-can"];

  states["hero-label"] = [
    { x: 0, y: 0, anchor: "c", opacity: 1 },
    { x: 0, y: 0, anchor: "c", opacity: 1 },
    { x: 0, y: 0, anchor: "c", opacity: 0 },
  ];

  states.tagline = ([0, 1, 2] as const).map((frame) => ({
    ...place(spec.tagline[frame][0], spec.tagline[frame][1], "tl", "c"),
    opacity: 1,
  })) as TrackStates["tagline"];

  const bottomAnchor = spec.bottomAnchor === "tl" ? "tl" : "c";
  const bottomAxis = spec.bottomAnchor === "tl" ? "l" : "c";

  const bottomXAxis: "c" | "l" | "r" =
    resolved.key === "desktop" ? "c" : bottomAxis;
  const bottomY = (frame: StoryFrame, y: number) =>
    frame === 0 ? y : y - lift;
  const bottomOpacity = (frame: StoryFrame) => (frame === 0 ? 1 : 0);

  states.subtext = ([0, 1, 2] as const).map((frame) => ({
    ...place(
      spec.subtext[0],
      bottomY(frame, spec.subtext[1]),
      bottomAnchor,
      bottomXAxis,
    ),
    opacity: bottomOpacity(frame),
  })) as TrackStates["subtext"];

  states.ctas = ([0, 1, 2] as const).map((frame) => ({
    ...place(spec.ctas[0], bottomY(frame, spec.ctas[1]), "c", "c"),
    opacity: bottomOpacity(frame),
  })) as TrackStates["ctas"];

  states.socials = ([0, 1, 2] as const).map((frame) => ({
    ...place(
      spec.bottomAnchor === "tl" ? spec.socials[0] + 264 : spec.socials[0],
      bottomY(frame, spec.socials[1]),
      spec.bottomAnchor === "tl" ? "tr" : "c",
      bottomXAxis,
    ),
    opacity: bottomOpacity(frame),
  })) as TrackStates["socials"];

  for (const key of FLAVOURS) {
    const [cx, bottom, s] = spec.cans[key];
    const cy = bottom - (BASE_CAN_HEIGHT * s) / 2;

    const canHidden: PositionedElement = {
      ...place(cx, cy + off, "c", "c"),
      scale: s,
      opacity: 0,
    };
    const canVisible: PositionedElement = {
      ...place(cx, cy, "c", "c"),
      scale: s,
      opacity: 1,
    };
    states[`can-${key}`] = [canHidden, { ...canHidden }, canVisible];

    const shadowY = bottom - 2 * (s / 0.7716);
    const smShadow = key === "eng" || key === "blue";

    const shadowWidth =
      BASE_CAN_WIDTH *
      s *
      (resolved.key === "desktop" && smShadow ? 1.008 : 1.096);
    const shadowX =
      cx +
      (resolved.key === "desktop"
        ? { eng: 5.45, red: 4.4, sky: 3.5, blue: -0.37 }[key]
        : 0);
    const shadowHidden: PositionedElement = {
      ...place(shadowX, shadowY + off, "c", "c"),
      width: shadowWidth,
      opacity: 0,
    };
    const shadowVisible: PositionedElement = {
      ...place(shadowX, shadowY, "c", "c"),
      width: shadowWidth,
      opacity: 1,
    };
    states[`shadow-${key}`] = [
      shadowHidden,
      { ...shadowHidden },
      shadowVisible,
    ];

    const ix = cx + (spec.infoDx[key] ?? 0);
    const iy = bottom + spec.infoGap;
    const infoHidden: PositionedElement = {
      ...place(ix, iy + 200, "c", "c"),
      opacity: 0,
    };
    const infoVisible: PositionedElement = {
      ...place(ix, iy, "c", "c"),
      opacity: 1,
    };
    states[`info-${key}`] = [infoHidden, { ...infoHidden }, infoVisible];
  }

  const infoGreenHidden: PositionedElement = {
    ...place(gix, giy + 160, "c", "c"),
    opacity: 0,
  };
  const infoGreenVisible: PositionedElement = {
    ...place(gix, giy, "c", "c"),
    opacity: 1,
  };
  states["info-green"] = [
    infoGreenHidden,
    { ...infoGreenHidden },
    infoGreenVisible,
  ];

  const hintHidden: PositionedElement = {
    ...place(gix, giy + 230, "c", "c"),
    opacity: 0,
  };
  const hintVisible: PositionedElement = {
    ...place(gix, giy + 74, "c", "c"),
    opacity: 1,
  };
  states.hint = [hintHidden, { ...hintHidden }, hintVisible];

  const glowY = gb - 7.5 * gs + 4 * gs;
  const glowWidth = BASE_CAN_WIDTH * gs * 1.033 * (324.8 / 265);
  const glowHidden: PositionedElement = {
    ...place(gcx, glowY, "c", "c"),
    scale: 0.4,
    opacity: 0,
    width: glowWidth,
  };
  const glowVisible: PositionedElement = {
    ...place(gcx, glowY, "c", "c"),
    scale: 1,
    opacity: 1,
    width: glowWidth,
  };
  states.glow = [glowHidden, { ...glowHidden }, glowVisible];

  return states;
}

export function getFramePositions(
  resolved: ResolvedLayout,
  frame: StoryFrame,
): FramePositions {
  const states = getTrackStates(resolved);
  const result = {} as FramePositions;

  for (const key of Object.keys(states) as TrackKey[]) {
    result[key] = states[key][frame];
  }

  return result;
}
