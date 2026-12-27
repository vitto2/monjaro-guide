/*
 * Offline shell. This file is the whole caching policy, so it can be audited in one read:
 *  - pages: only SHELL_PAGES, which are public and identical for everyone;
 *  - files: only build assets those pages reference;
 *  - anything else (sign-in, dashboard, API, data requests) is never intercepted or stored.
 */
const CACHE_NAME = "shell-v1";
const EMERGENCY_PAGE = "/emergencia";
const OFFLINE_PAGE = "/offline";
const SHELL_PAGES = [EMERGENCY_PAGE, OFFLINE_PAGE];
const STATIC_PREFIX = "/_next/static/";
/** With a weak signal the browser can wait for a minute, and an emergency cannot. */
const MAX_WAIT_MS = 2000;

/** Decides what the worker may do with a request: "page", "asset", "navigation" or null. */
function classifyRequest({ method, mode, url }, origin) {
  const target = new URL(url);
  if (method !== "GET" || target.origin !== origin) return null;
  if (mode === "navigate") return SHELL_PAGES.includes(target.pathname) ? "page" : "navigation";
  if (target.pathname.startsWith(STATIC_PREFIX)) return "asset";
  return null;
}

function findAssets(text) {
  return [...new Set(text.match(/\/_next\/static\/[^"'\\\s<>()?]+/g) ?? [])];
}

function findCssAssets(css, cssUrl) {
  return [...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)]
    .map((match) => new URL(match[1], cssUrl))
    .filter(
      (url) => url.origin === new URL(cssUrl).origin && url.pathname.startsWith(STATIC_PREFIX),
    )
    .map((url) => url.pathname);
}

async function fetchPublic(path) {
  // No cookies: the stored copy can never depend on who is signed in.
  const response = await fetch(path, { credentials: "omit", cache: "no-cache" });
  if (!response.ok || response.redirected) throw new Error("Shell file unavailable");
  return response;
}

async function storeShell() {
  const pages = await Promise.all(
    SHELL_PAGES.map(async (path) => ({ path, response: await fetchPublic(path) })),
  );
  const assets = new Set();
  for (const { response } of pages) {
    for (const asset of findAssets(await response.clone().text())) assets.add(asset);
  }

  const cache = await caches.open(CACHE_NAME);
  const storeAsset = async (path) => {
    let response = await cache.match(path);
    if (!response) {
      response = await fetchPublic(path);
      await cache.put(path, response.clone());
    }
    return response;
  };

  await Promise.all(
    [...assets].map(async (path) => {
      const response = await storeAsset(path);
      if (!path.endsWith(".css")) return;
      const nested = findCssAssets(await response.text(), new URL(path, self.location.origin).href);
      for (const file of nested) assets.add(file);
      await Promise.all(nested.map(storeAsset));
    }),
  );

  // Pages go in last, so a stored page always has its files.
  await Promise.all(pages.map(({ path, response }) => cache.put(path, response)));

  const keep = new Set([...SHELL_PAGES, ...assets]);
  for (const request of await cache.keys()) {
    if (!keep.has(new URL(request.url).pathname)) await cache.delete(request);
  }
}

/** The newest page when it arrives soon, and the stored copy when the signal or the server fails. */
async function openPage(event, path) {
  const network = fetch(event.request);
  // A new deploy changes file names, so refresh the stored copy in the background.
  event.waitUntil(network.then((response) => response.ok && storeShell()).catch(() => {}));

  const cached = await caches.match(path, { cacheName: CACHE_NAME });
  if (!cached) return network;
  const fresh = network.then(
    (response) => (response.ok ? response : cached),
    () => cached,
  );
  const late = new Promise((resolve) => setTimeout(() => resolve(cached), MAX_WAIT_MS));
  return Promise.race([fresh, late]);
}

self.addEventListener("install", (event) => {
  event.waitUntil(storeShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const kind = classifyRequest(event.request, self.location.origin);
  const { pathname } = new URL(event.request.url);

  if (kind === "page") {
    event.respondWith(openPage(event, pathname));
  } else if (kind === "navigation") {
    // Always from the network. Offline, show the generic page, never stored personal data.
    event.respondWith(
      fetch(event.request).catch(
        async () =>
          (await caches.match(OFFLINE_PAGE, { cacheName: CACHE_NAME })) ?? Response.error(),
      ),
    );
  } else if (kind === "asset") {
    event.respondWith(
      caches
        .match(event.request, { cacheName: CACHE_NAME })
        .then((cached) => cached ?? fetch(event.request)),
    );
  }
});
