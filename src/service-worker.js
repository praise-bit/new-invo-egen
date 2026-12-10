/* eslint-disable no-restricted-globals */
import { clientsClaim } from "workbox-core";
import { precacheAndRoute, createHandlerBoundToURL } from "workbox-precaching";
import { registerRoute, NavigationRoute } from "workbox-routing";

clientsClaim();

precacheAndRoute([
  ...self.__WB_MANIFEST,
  { url: "/invoice_canvas.jpeg", revision: "1" },
  { url: "/waybill_canvas.jpeg", revision: "1" },
  { url: "/letter_canvas.jpeg", revision: "1" },
  { url: "/signature.png", revision: "1" },
]);

registerRoute(new NavigationRoute(createHandlerBoundToURL("/index.html")));

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
