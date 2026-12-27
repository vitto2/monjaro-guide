import type { Site } from "@/lib/records";

/*
 * Sober line drawings and diagrams, in the app's own colors. They are decoration next to text
 * that says the same thing, so screen readers skip them. The pen and the vial are generic on
 * purpose: no brand shape, color or label.
 */

/** Brand mark, for the dark ground: the seven days of a week in a ring. The first one is the injection day. */
export function BrandMark({ className }: { className?: string }) {
  const day = (index: number) => (
    <circle
      key={index}
      cx="16"
      cy="16"
      r="12"
      pathLength="7"
      strokeDasharray="0.72 6.28"
      strokeDashoffset={-index - 0.14}
      stroke={index === 0 ? "var(--color-accent)" : "var(--color-deep-text)"}
    />
  );
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="5" transform="rotate(-115.7 16 16)">
        {[0, 1, 2, 3, 4, 5, 6].map(day)}
      </g>
    </svg>
  );
}

export function PenPicture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 214 40" aria-hidden="true" className={className}>
      <rect x="1" y="12" width="20" height="16" rx="3" fill="var(--color-control)" />
      <rect
        x="16"
        y="5"
        width="130"
        height="30"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <rect x="58" y="14" width="50" height="12" rx="3" fill="var(--color-primary-soft)" />
      <path
        d="M66 17v6M74 17v6M82 17v6M90 17v6M98 17v6"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />
      <rect x="138" y="4" width="5" height="32" fill="var(--color-accent)" />
      <path d="M143 4h58a11 11 0 0 1 11 11v10a11 11 0 0 1-11 11h-58z" fill="var(--color-primary)" />
      <path d="M154 11h36" stroke="var(--color-deep-text)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function VialPicture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 88" aria-hidden="true" className={className}>
      <path
        d="M19 20v5c0 4-13 6-13 15v40a6 6 0 0 0 6 6h32a6 6 0 0 0 6-6V40c0-9-13-11-13-15v-5z"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <path d="M7 60h42v20a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z" fill="var(--color-primary-soft)" />
      <path d="M14 50h28M14 56h18" stroke="var(--color-control)" strokeWidth="1.5" />
      <rect x="15" y="2" width="26" height="14" rx="2.5" fill="var(--color-primary)" />
      <rect x="17" y="16" width="22" height="4" fill="var(--color-accent)" />
    </svg>
  );
}

/** Centers and radii of the highlighted area, on the right half of the figure. */
const AREAS: Record<Site, [cx: number, cy: number, rx: number, ry: number][]> = {
  abdomen: [[40, 59, 8, 6.5]],
  thigh: [
    [47.4, 87, 3.8, 9],
    [32.6, 87, 3.8, 9],
  ],
  arm: [
    [57.2, 42, 2.8, 7],
    [22.8, 42, 2.8, 7],
  ],
};

const HALF_BODY =
  "M40 19h3.6v5c.6 2.6 4 3.7 8.4 4.9 4.7 1.2 7 4 7.5 9.1L62 56l2.7 16c.4 3-1.200 5.500-2.7 5-1.600-.5-2-2.500-2.300-5L56 57l-2.7-13c-.3 6-1.900 10-2.200 14 0 4 3 8 3.400 13L53 93l-2.200 26h-6.600L42 94l-1.600-17H40z";

/** Front view diagram, like the ones in a leaflet: one neutral figure, without measurements. */
function Body({ color }: { color: string }) {
  return (
    <g fill={color}>
      <ellipse cx="40" cy="11" rx="6.8" ry="8.6" />
      <path d="M36.4 15h7.2v12h-7.2z" />
      {/* The halves overlap a little, so no line shows between them. */}
      <path d="M39.5 24h1v53h-1z" />
      <path d={HALF_BODY} />
      <path d={HALF_BODY} transform="matrix(-1 0 0 1 80 0)" />
    </g>
  );
}

const areaEllipses = (site: Site) =>
  AREAS[site].map(([cx, cy, rx, ry]) => (
    <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} className="site-area" />
  ));

export function SitePicture({ site, className }: { site: Site; className?: string }) {
  return (
    <svg viewBox="12 0 56 114" aria-hidden="true" className={className}>
      <Body color="var(--color-figure)" />
      <g fill="var(--color-primary)">{areaEllipses(site)}</g>
    </svg>
  );
}

/** From each area to the middle of its row, when three rows of equal height sit beside the map. */
const LEADERS: Record<Site, string> = {
  arm: "M60.5 38L72 18.7H84",
  abdomen: "M48.5 58.5L62 56H84",
  thigh: "M51.5 88L66 93.3H84",
};
/** The order on the body, which is also the order of the keyboard. */
export const SITES_ON_BODY: Site[] = ["arm", "abdomen", "thigh"];

/** Room for the map and the names side by side. With larger letters, the names go below. */
export const SITE_MAP_GRID =
  "grid gap-4 @[17rem]:grid-cols-[minmax(0,1fr)_minmax(8.25rem,2fr)] @[17rem]:gap-0 @[21rem]:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]";

/**
 * The three sites on one body, for the dark ground, with a line from each area to its name.
 * The names and the choice live outside: here a tap on the body is only a shortcut.
 */
export function SiteMap({
  chosen,
  onPick,
  className,
}: {
  chosen?: Site;
  onPick?: (site: Site) => void;
  className?: string;
}) {
  return (
    <svg viewBox="12 0 72 112" aria-hidden="true" className={className}>
      <Body color="var(--color-deep-figure)" />
      {SITES_ON_BODY.map((site) => {
        const isChosen = site === chosen;
        return (
          <g
            key={site}
            onClick={onPick && (() => onPick(site))}
            className={onPick && "cursor-pointer"}
          >
            <path
              d={LEADERS[site]}
              fill="none"
              stroke={isChosen ? "var(--color-accent)" : "var(--color-deep-track)"}
              strokeWidth={isChosen ? 0.7 : 0.4}
            />
            <g
              // The clear outline makes a small area easy to hit.
              stroke="transparent"
              strokeWidth="7"
              fill={isChosen ? "var(--color-accent)" : "var(--color-deep-track)"}
            >
              {AREAS[site].map(([cx, cy, rx, ry]) => (
                <ellipse
                  key={`${cx} ${isChosen}`}
                  cx={cx}
                  cy={cy}
                  rx={rx}
                  ry={ry}
                  className={isChosen ? "site-area is-chosen" : "site-area"}
                />
              ))}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
