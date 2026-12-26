import type { Site } from "@/lib/records";

/*
 * Flat drawings made of circles and rounded rectangles, in the app's own colors. They are
 * decoration next to text that says the same thing, so screen readers skip them. The pen and the
 * vial are generic on purpose: no brand shape, color or label.
 */

const dayColor = (weekday: number) => `var(--color-day-${weekday})`;

/** Day 1 of the week: a circle with soft waves, so it stands out by shape and not only by color. */
export function SunShape({ className, fill }: { className?: string; fill: string }) {
  const petals = Array.from({ length: 12 }, (_, index) => {
    const angle = (index * Math.PI) / 6;
    // Rounded so the server and the browser write the same number.
    const at = (offset: number) => Number((50 + 38 * offset).toFixed(2));
    return <circle key={index} cx={at(Math.cos(angle))} cy={at(Math.sin(angle))} r="12" />;
  });
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill={fill}>
      <circle cx="50" cy="50" r="42" />
      {petals}
    </svg>
  );
}

export function PenPicture({ className, label }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 220 64" aria-hidden="true" className={className}>
      <rect x="0" y="14" width="22" height="36" rx="8" fill="var(--color-day-4)" />
      <rect x="16" y="8" width="138" height="48" rx="14" fill="var(--color-primary)" />
      <rect x="34" y="17" width="88" height="30" rx="8" fill="white" />
      {label ? (
        <text
          x="78"
          y="39"
          textAnchor="middle"
          fontSize="20"
          fontWeight="700"
          fill="var(--color-foreground)"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {label}
        </text>
      ) : (
        <>
          <rect x="44" y="25" width="46" height="5" rx="2.5" fill="var(--color-day-1)" />
          <rect x="44" y="34" width="30" height="5" rx="2.5" fill="var(--color-day-2)" />
        </>
      )}
      <rect x="150" y="12" width="60" height="40" rx="12" fill="var(--color-day-0)" />
      <rect x="196" y="22" width="24" height="20" rx="8" fill="var(--color-day-0)" />
      <rect x="164" y="20" width="6" height="24" rx="3" fill="white" opacity=".7" />
    </svg>
  );
}

export function VialPicture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 88" aria-hidden="true" className={className}>
      <rect x="16" y="0" width="32" height="16" rx="6" fill="var(--color-day-4)" />
      <rect x="21" y="13" width="22" height="12" fill="var(--color-primary)" />
      <rect x="6" y="21" width="52" height="66" rx="15" fill="var(--color-primary)" />
      <rect x="13" y="40" width="38" height="30" rx="7" fill="white" />
      <rect x="20" y="48" width="24" height="5" rx="2.5" fill="var(--color-day-1)" />
      <rect x="20" y="57" width="15" height="5" rx="2.5" fill="var(--color-day-2)" />
    </svg>
  );
}

const SPOTS: Record<Site, { cx: number; cy: number }> = {
  abdomen: { cx: 36, cy: 41 },
  thigh: { cx: 29.5, cy: 66 },
  arm: { cx: 54, cy: 30 },
};

/** A pictogram, like the ones on doors: no body type, no measurements. */
export function SitePicture({ site, className }: { site: Site; className?: string }) {
  const { cx, cy } = SPOTS[site];
  return (
    <svg viewBox="0 0 72 88" aria-hidden="true" className={className}>
      <g fill="var(--color-primary)">
        <circle cx="36" cy="11" r="9" />
        <rect x="24" y="23" width="24" height="34" rx="8" />
        <rect x="13" y="24" width="9" height="30" rx="4.5" />
        <rect x="50" y="24" width="9" height="30" rx="4.5" />
        <rect x="24" y="46" width="11" height="40" rx="5.5" />
        <rect x="37" y="46" width="11" height="40" rx="5.5" />
      </g>
      <circle cx={cx} cy={cy} r="9.5" fill="white" />
      <circle cx={cx} cy={cy} r="7" fill="var(--color-day-4)" />
    </svg>
  );
}

/** Seven colors on a path: used where there is no week to show yet. */
export function WeekPicture({ className }: { className?: string }) {
  const points = [
    [30, 88],
    [48, 50],
    [82, 25],
    [124, 16],
    [166, 25],
    [200, 50],
    [218, 88],
  ] as const;
  return (
    <svg viewBox="0 0 248 116" aria-hidden="true" className={className}>
      {points.map(([x, y], index) => (
        <circle key={x} cx={x} cy={y} r={index === 0 ? 20 : 13} fill={dayColor((index + 4) % 7)} />
      ))}
      <g transform="translate(74 62) scale(.46)">
        <rect x="0" y="14" width="22" height="36" rx="8" fill="var(--color-day-4)" />
        <rect x="16" y="8" width="138" height="48" rx="14" fill="var(--color-primary)" />
        <rect x="34" y="17" width="88" height="30" rx="8" fill="white" />
        <rect x="150" y="12" width="60" height="40" rx="12" fill="var(--color-day-0)" />
      </g>
    </svg>
  );
}
