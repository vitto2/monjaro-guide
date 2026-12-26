import { inspect } from "node:util";
import { describe, expect, it } from "vitest";
import { withVerifiedTls } from "@/server/db/connection";

const HOST = "postgresql://owner:p%40ss@db.example.test/app";

describe("withVerifiedTls", () => {
  it.each(["", "?sslmode=require", "?sslmode=disable", "?sslmode=no-verify", "?ssl=0"])(
    "verifies the server when the address ends with '%s'",
    (query) => {
      const url = new URL(withVerifiedTls(HOST + query));
      expect(url.search).toBe("?sslmode=verify-full");
      expect(url.password).toBe("p%40ss");
    },
  );

  it("keeps the other options", () => {
    const address = withVerifiedTls(`${HOST}?sslmode=require&channel_binding=require`);
    expect(new URL(address).searchParams.get("channel_binding")).toBe("require");
  });

  it("leaves a local database alone, since it has no certificate", () => {
    const local = "postgresql://me:pw@localhost:5432/app";
    expect(withVerifiedTls(local)).toBe(local);
  });

  it("does not repeat a broken address, which has the password", () => {
    let caught: unknown;
    try {
      withVerifiedTls("postgresql//owner:secret@host/app");
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(inspect(caught, { showHidden: true })).not.toContain("secret");
  });
});
