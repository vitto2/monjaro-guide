"use client";

import { useRef, useState } from "react";
import { labelOf, SITES, type Site } from "@/lib/records";
import { describe, FieldError } from "./form/field";
import { SITE_MAP_GRID, SiteMap, SITES_ON_BODY } from "./illustrations";

/**
 * Where the injection was, on a map of the body as in a leaflet. The radio buttons are the real
 * control; a tap on the body presses them.
 */
export function SiteChooser({
  hint,
  error,
  lastSite,
  defaultValue,
}: {
  hint?: string;
  error?: string;
  lastSite?: Site;
  defaultValue?: string;
}) {
  const [chosen, setChosen] = useState(SITES.find(({ value }) => value === defaultValue)?.value);
  const inputs = useRef<Partial<Record<Site, HTMLInputElement | null>>>({});

  return (
    <fieldset className="min-w-0" {...describe("site", error, hint)}>
      <legend className="text-title font-medium">
        <span className="font-display">Onde você aplicou?</span>
      </legend>
      {hint && (
        <p id="site-ajuda" className="mt-2 max-w-[60ch] text-pretty text-deep-text">
          {hint}
        </p>
      )}
      {error && (
        <div className="mt-4 rounded-xl bg-emergency-soft px-4 py-3">
          <FieldError name="site" error={error} />
        </div>
      )}
      <div className="@container mx-auto mt-4 max-w-104">
        <div className={SITE_MAP_GRID}>
          <SiteMap
            chosen={chosen}
            onPick={(site) => inputs.current[site]?.click()}
            className="mx-auto max-h-72 w-full max-w-52"
          />
          <div className="grid gap-2 @[17rem]:grid-rows-3 @[17rem]:items-center">
            {SITES_ON_BODY.map((site) => (
              <label
                key={site}
                className="flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border border-deep-track bg-deep px-3 py-2 transition-colors duration-150 hover:bg-deep-panel has-checked:border-accent has-checked:bg-accent has-checked:text-foreground"
              >
                <input
                  ref={(input) => {
                    inputs.current[site] = input;
                  }}
                  type="radio"
                  name="site"
                  value={site}
                  checked={chosen === site}
                  onChange={() => setChosen(site)}
                  required
                  className="size-5 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-deep-text checked:border-[0.375rem] checked:border-foreground"
                />
                <span className="min-w-0">
                  <span className="block font-display leading-tight font-semibold">
                    {labelOf(SITES, site)}
                  </span>
                  {site === lastSite && (
                    <span className="block text-sm leading-tight">Última vez</span>
                  )}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </fieldset>
  );
}
