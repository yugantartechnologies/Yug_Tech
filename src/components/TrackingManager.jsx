import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { initTracking, trackPageView, trackContactClick } from "../utils/tracking";
import { isPrivateRoute } from "../config/trackingConfig";

/**
 * Initializes GTM/GA4/Ads/Meta Pixel on public routes, tracks virtual SPA pageviews,
 * and attaches a global delegated listener for WhatsApp, tel:, and mailto: clicks.
 */
export default function TrackingManager() {
  const location = useLocation();

  useEffect(() => {
    if (isPrivateRoute(location.pathname)) return;
    initTracking(location.pathname);
    // Defer page_view slightly so MetaTags updates document.title first
    const timer = window.setTimeout(() => {
      trackPageView(location.pathname, document.title);
    }, 50);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    const handleDocumentClick = (e) => {
      const anchor = e.target?.closest?.("a[href]");
      if (!anchor) return;
      const href = (anchor.getAttribute("href") || "").trim();
      const lowerHref = href.toLowerCase();

      if (lowerHref.includes("wa.me") || lowerHref.includes("api.whatsapp.com")) {
        trackContactClick({
          channel: "whatsapp",
          label: anchor.getAttribute("aria-label") || anchor.textContent?.trim() || "WhatsApp CTA",
        });
      } else if (lowerHref.startsWith("tel:")) {
        trackContactClick({
          channel: "phone",
          label: anchor.textContent?.trim() || "Phone CTA",
        });
      } else if (lowerHref.startsWith("mailto:")) {
        trackContactClick({
          channel: "email",
          label: "Email CTA",
        });
      }
    };

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  return null;
}
