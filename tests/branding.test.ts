import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";

describe("web app manifest", () => {
  it("is in pt-BR and installable", () => {
    const { lang, display, icons, start_url } = manifest();
    expect(lang).toBe("pt-BR");
    expect(display).toBe("standalone");
    expect(start_url).toBe("/");
    expect(icons?.map((icon) => icon.sizes)).toEqual(
      expect.arrayContaining(["192x192", "512x512"]),
    );
  });

  it("does not use a medicine brand", () => {
    expect(JSON.stringify(manifest())).not.toMatch(/mo[u]?njaro|ozempic|wegovy|zepbound/i);
  });
});
