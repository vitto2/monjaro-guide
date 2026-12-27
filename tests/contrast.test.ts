import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");
const token = (name: string) => {
  const hex = css.match(new RegExp(`--color-${name}: (#[0-9a-f]{6});`))?.[1];
  if (!hex) throw new Error(`Missing token ${name}`);
  return hex;
};

function luminance(hex: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(one: string, other: string) {
  const [dark = 0, light = 0] = [luminance(token(one)), luminance(token(other))].sort(
    (a, b) => a - b,
  );
  return (light + 0.05) / (dark + 0.05);
}

const TEXT: [text: string, background: string][] = [
  ...["background", "surface", "primary-soft", "emergency-soft", "accent", "accent-hover"].map(
    (background): [string, string] => ["foreground", background],
  ),
  ...["background", "surface", "primary-soft"].flatMap((background): [string, string][] => [
    ["primary", background],
    ["muted", background],
  ]),
  ["surface", "primary"],
  ["surface", "primary-hover"],
  ["surface", "deep"],
  ["surface", "deep-panel"],
  ["deep-text", "deep"],
  ["deep-text", "deep-panel"],
  ["surface", "emergency"],
  ["surface", "emergency-hover"],
  ["emergency", "surface"],
  ["emergency", "emergency-soft"],
  ["success", "success-soft"],
  ["notice-text", "notice"],
];

describe("color contrast (WCAG 2.2 AA)", () => {
  it.each(TEXT)("text %s on %s has at least 4.5:1", (text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ["control", "surface"],
    ["control", "background"],
    ["primary", "figure"],
    ["accent", "deep"],
    ["accent", "deep-panel"],
    ["accent", "deep-figure"],
    ["deep-track", "deep"],
    ["surface", "primary"],
  ])("shape %s on %s has at least 3:1", (shape, background) => {
    expect(contrast(shape!, background!)).toBeGreaterThanOrEqual(3);
  });
});
