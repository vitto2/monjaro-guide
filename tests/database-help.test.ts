import { describe, expect, it } from "vitest";
import { explainDatabaseError, findAddressProblem } from "../scripts/database-help";

const DIRECT = "postgresql://user:secret@ep-example.sa-east-1.aws.neon.tech/neondb";

describe("findAddressProblem", () => {
  it("accepts a direct address", () => {
    expect(findAddressProblem(DIRECT)).toBeNull();
  });

  it.each([
    ["empty", undefined, /vazia/],
    ["not an address", "abc", /não parece/],
    ["the example", "postgresql://user:password@host.sa-east-1.aws.neon.tech/dbname", /exemplo/],
    ["pooled", DIRECT.replace("ep-example.", "ep-example-pooler."), /pool/],
  ])("explains when it is %s, without showing the password", (_case, url, message) => {
    const problem = findAddressProblem(url);
    expect(problem).toMatch(message);
    expect(problem).not.toContain("secret");
  });
});

describe("explainDatabaseError", () => {
  it("finds the reason inside a wrapped error", () => {
    const wrapped = new Error("query failed", { cause: { code: "28P01" } });
    expect(explainDatabaseError(wrapped)).toMatch(/senha incorretos/);
  });

  it("recognizes a timeout, which comes without a code", () => {
    const timeout = new Error("Connection terminated due to connection timeout");
    expect(explainDatabaseError(timeout)).toMatch(/outra rede/);
  });

  it("shows only the code when it does not know the reason", () => {
    const unknown = Object.assign(new Error("secret detail"), { code: "XX000" });
    const text = explainDatabaseError(unknown);
    expect(text).toContain("XX000");
    expect(text).not.toContain("secret");
  });

  it("does not break without a code", () => {
    expect(explainDatabaseError(new Error("x"))).toContain("sem código");
  });
});
