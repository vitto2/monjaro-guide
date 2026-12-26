import { createHmac } from "node:crypto";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/webhooks/clerk/route";
import { users } from "@/server/db/schema";
import { ensureUser } from "@/server/db/users";
import { createTestDb } from "./helpers/db";

const { store } = vi.hoisted(() => ({ store: { db: undefined as never } }));
vi.mock("server-only", () => ({}));
vi.mock("@/server/db/client", () => ({ getDb: () => store.db }));

const { db } = await createTestDb();
store.db = db as never;

const KEY = Buffer.from("fictional-signing-key-for-tests!");
const CLERK_ID = "fictional_closed";
const PRIVATE = "pessoa@example.com";

function message(type: string, { key = KEY, secondsAgo = 0, id = CLERK_ID } = {}) {
  const body = JSON.stringify({ type, object: "event", data: { id, note: PRIVATE } });
  const time = String(Math.floor(Date.now() / 1000) - secondsAgo);
  const signature = createHmac("sha256", key).update(`msg_1.${time}.${body}`).digest("base64");
  return new NextRequest("https://app.example.com/api/webhooks/clerk", {
    method: "POST",
    body,
    headers: {
      "content-length": String(body.length),
      "svix-id": "msg_1",
      "svix-timestamp": time,
      "svix-signature": `v1,${signature}`,
    },
  });
}

let log: ReturnType<typeof vi.spyOn>;
beforeEach(async () => {
  vi.stubEnv("CLERK_WEBHOOK_SIGNING_SECRET", `whsec_${KEY.toString("base64")}`);
  log = vi.spyOn(console, "warn").mockImplementation(() => {});
  log.mockClear();
  await ensureUser(db, CLERK_ID);
  await ensureUser(db, "fictional_stays");
});

describe("account deleted in Clerk", () => {
  it("erases that person here, and only that one, even when the message repeats", async () => {
    expect((await POST(message("user.deleted"))).status).toBe(204);
    expect((await POST(message("user.deleted"))).status).toBe(204);
    const left = await db.select({ id: users.clerkUserId }).from(users);
    expect(left).toEqual([{ id: "fictional_stays" }]);
  });

  it("ignores other messages", async () => {
    expect((await POST(message("user.updated"))).status).toBe(204);
    expect(await db.$count(users)).toBe(2);
  });

  it.each([
    ["signed with another key", () => message("user.deleted", { key: Buffer.from("other") })],
    ["repeated an hour later", () => message("user.deleted", { secondsAgo: 3600 })],
    [
      "without a signature",
      () => {
        const request = message("user.deleted");
        request.headers.delete("svix-signature");
        return request;
      },
    ],
  ])("refuses a message %s and reports it without personal data", async (_case, build) => {
    expect((await POST(build())).status).toBe(400);
    expect(await db.$count(users)).toBe(2);
    expect(log.mock.calls).toEqual([['{"type":"security","event":"webhook_rejected"}']]);
  });

  it.each(["", undefined])("refuses everything while the secret is %j", async (secret) => {
    vi.stubEnv("CLERK_WEBHOOK_SIGNING_SECRET", secret);
    const forged = message("user.deleted", { key: Buffer.alloc(0) });
    expect((await POST(forged)).status).toBe(400);
    expect(await db.$count(users)).toBe(2);
  });

  it.each(["99999999", null, "abc"])("does not read a body of size %s", async (size) => {
    const request = message("user.deleted");
    if (size) request.headers.set("content-length", size);
    else request.headers.delete("content-length");
    expect((await POST(request)).status).toBe(413);
  });
});
