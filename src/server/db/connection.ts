const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Makes the driver check that the server is really the database, whatever the address says.
 * A pasted "sslmode=require" means a weaker check in the next major version of pg.
 */
export function withVerifiedTls(address: string): string {
  let url: URL;
  try {
    url = new URL(address);
  } catch {
    // The original error carries the whole address, password included.
    throw new Error("The database address is not valid. See .env.example.");
  }
  if (LOCAL_HOSTS.has(url.hostname)) return address;

  url.searchParams.delete("ssl");
  url.searchParams.delete("uselibpqcompat");
  url.searchParams.set("sslmode", "verify-full");
  return url.toString();
}
