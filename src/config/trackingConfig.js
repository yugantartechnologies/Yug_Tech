/**
 * Centralized Tag Manager, Search Console & Conversion Event Configuration
 * GTM Container ID (`GTM-M73HBV7T`) is installed cleanly once in public/index.html.
 * Do not install standalone gtag.js separately; manage GA4 & Ads tags inside GTM.
 */

const cleanEnv = (val) => (typeof val === "string" ? val.trim() : "");

export const TRACKING_CONFIG = {
  gtmContainerId: "GTM-M73HBV7T",
  googleSearchConsoleVerification: cleanEnv(
    process.env.REACT_APP_GSC_VERIFICATION
  ),
  metaPixelId: cleanEnv(process.env.REACT_APP_META_PIXEL_ID),
};

export const PRIVATE_TRACKING_PREFIXES = [
  "/admin",
  "/login",
  "/attendance",
  "/registration",
];

export function isPrivateRoute(pathname = "") {
  const normalized = pathname || "";
  return PRIVATE_TRACKING_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
  );
}
