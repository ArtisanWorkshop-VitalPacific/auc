import { clientsClaim } from "workbox-core";
import { cleanupOutdatedCaches, createHandlerBoundToURL, matchPrecache, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";
import { createPartialResponse } from "workbox-range-requests";

self.skipWaiting();
clientsClaim();

// Precache stores the whole file. Browsers request video as byte ranges, so
// answer those from the precached body instead of letting the precache route
// return a range-unaware 200.
registerRoute(({ url }) => url.pathname.endsWith(".mp4"), async ({ request }) => {
  const key = decodeURIComponent(new URL(request.url).pathname.replace(/^\//, ""));
  const cached = await matchPrecache(key);
  if (!cached) return fetch(request);
  if (request.headers.has("range")) return createPartialResponse(request, cached.clone());
  return cached;
});

precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

// Only real navigations fall back to the app shell. A crawler fetching
// /og-image.png (or any static file) must get that file, never index.html.
registerRoute(new NavigationRoute(createHandlerBoundToURL("index.html"), {
  denylist: [/^\/og-image\.png$/, /\.(?:png|jpe?g|svg|webp|gif|mp4|ico|webmanifest|js|css|woff2?)$/i],
}));
