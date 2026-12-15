import { TRACKING_CONFIG, isPrivateRoute } from "../config/trackingConfig";

let initialized = false;

function getDataLayer() {
  if (typeof window === "undefined") return null;
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function appendScriptOnce(id, attrs = {}) {
  if (typeof document === "undefined") return;
  if (id && document.getElementById(id)) return;
  const script = document.createElement("script");
  if (id) script.id = id;
  Object.entries(attrs).forEach(([key, val]) => {
    if (val === true) script[key] = true;
    else if (val !== undefined && val !== null) script.setAttribute(key, String(val));
  });
  document.head.appendChild(script);
}

/**
 * Ensures Search Console verification & dataLayer readiness on public routes
 * WITHOUT duplicating GTM (`GTM-M73HBV7T` is loaded once in public/index.html)
 * and WITHOUT installing standalone gtag.js separately.
 */
export function initTracking(pathname = "/") {
  if (typeof window === "undefined" || initialized || isPrivateRoute(pathname)) {
    return;
  }

  getDataLayer();

  const { googleSearchConsoleVerification, metaPixelId } = TRACKING_CONFIG;

  // Optional Search Console HTML Tag verification token from environment variables
  if (googleSearchConsoleVerification && typeof document !== "undefined") {
    let gscTag = document.head.querySelector('meta[name="google-site-verification"]');
    if (!gscTag) {
      gscTag = document.createElement("meta");
      gscTag.setAttribute("name", "google-site-verification");
      document.head.appendChild(gscTag);
    }
    gscTag.setAttribute("content", googleSearchConsoleVerification);
  }

  // Optional standalone Meta Pixel fallback ONLY if explicitly configured via env and not already present
  if (metaPixelId && typeof window.fbq !== "function") {
    const fbqFn = function fbq() {
      if (fbqFn.callMethod) {
        fbqFn.callMethod.apply(fbqFn, arguments);
      } else {
        fbqFn.queue.push(arguments);
      }
    };
    fbqFn.push = fbqFn;
    fbqFn.loaded = true;
    fbqFn.version = "2.0";
    fbqFn.queue = [];
    window.fbq = fbqFn;
    if (!window._fbq) window._fbq = fbqFn;

    appendScriptOnce("yugantar-meta-pixel", {
      async: true,
      src: "https://connect.facebook.net/en_US/fbevents.js",
    });
    window.fbq("init", metaPixelId);
  }

  initialized = true;
}

/**
 * Push virtual SPA page_view event to GTM dataLayer on public route transitions.
 */
export function trackPageView(pathname, pageTitle) {
  if (typeof window === "undefined" || isPrivateRoute(pathname)) return;
  initTracking(pathname);

  const dl = getDataLayer();
  if (dl) {
    dl.push({
      event: "virtual_page_view",
      page_path: pathname,
      page_title: pageTitle || document.title,
      page_location: window.location.href,
    });
  }

  if (typeof window.fbq === "function" && TRACKING_CONFIG.metaPixelId) {
    window.fbq("track", "PageView");
  }
}

/**
 * Push confirmed lead conversion events to GTM dataLayer ONLY after successful form submission.
 * Never exposes PII (emails, phone numbers, names).
 */
export function trackLeadSubmission({
  eventName = "lead_form_submission",
  formName = "Inquiry Form",
  serviceName = "General Inquiry",
  pagePath,
} = {}) {
  if (typeof window === "undefined") return;
  const path = pagePath || window.location.pathname;
  if (isPrivateRoute(path)) return;

  const dl = getDataLayer();
  if (dl) {
    dl.push({
      event: eventName,
      form_name: formName,
      service_name: serviceName,
      page_path: path,
      is_confirmed_lead: true,
    });
    dl.push({
      event: "generate_lead",
      lead_source: formName,
      service_category: serviceName,
      page_path: path,
      is_confirmed_lead: true,
    });
  }

  if (typeof window.fbq === "function" && TRACKING_CONFIG.metaPixelId) {
    window.fbq("track", "Lead", {
      content_name: serviceName,
      content_category: formName,
    });
  }
}

/**
 * Push contact engagement clicks (WhatsApp, Phone, Email) to GTM dataLayer.
 * Explicitly marked `is_conversion: false` so button taps are not counted as confirmed leads.
 */
export function trackContactClick({ channel, label = "" } = {}) {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (isPrivateRoute(path)) return;

  const eventMap = {
    whatsapp: "whatsapp_click",
    phone: "phone_click",
    email: "email_click",
  };
  const eventName = eventMap[channel] || "contact_link_click";

  const dl = getDataLayer();
  if (dl) {
    dl.push({
      event: eventName,
      contact_channel: channel,
      link_label: label,
      page_path: path,
      is_conversion: false,
    });
  }
}
