import type { TrackKey } from "../types";

export type TrackWindow = readonly [number, number];

export function getTrackWindows(key: TrackKey): [TrackWindow, TrackWindow] {
  switch (key) {
    case "wordmark":
      return [
        [0, 0.8],
        [0, 1],
      ];
    case "aboutLeftImage":
      return [
        [0, 0.85],
        [0, 0.7],
      ];
    case "hero-can":
      return [
        [0, 1],
        [0.08, 0.92],
      ];
    case "hero-label":
      return [
        [0, 1],
        [0.34, 0.66],
      ];
    case "tagline":
      return [
        [0.12, 1],
        [0, 0.62],
      ];
    case "subtext":
    case "ctas":
    case "socials":
      return [
        [0, 0.5],
        [0, 1],
      ];
    case "glow":
    case "info-green":
      return [
        [0, 1],
        [0.6, 1],
      ];
    case "hint":
      return [
        [0, 1],
        [0.72, 1],
      ];
    default:
      break;
  }

  if (key.startsWith("can-") || key.startsWith("shadow-")) {
    const outer = key.endsWith("eng") || key.endsWith("blue");
    return [[0, 1], outer ? [0.3, 0.95] : [0.2, 0.85]];
  }

  if (key.startsWith("info-")) {
    return [
      [0, 1],
      [0.55, 1],
    ];
  }

  return [
    [0, 1],
    [0, 1],
  ];
}
