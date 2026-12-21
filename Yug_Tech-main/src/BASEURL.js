// Smart BASE_URL detection for development and production
const getBaseUrl = () => {
  // Custom backend URL provided via environment (highest priority for production deployments)
  if (process.env.REACT_APP_API_URL) {
    return String(process.env.REACT_APP_API_URL).replace(/\/+$/, "");
  }

  if (typeof window !== "undefined") {
    const { hostname } = window.location;
    // Local development or local network IP (e.g. mobile testing on same Wi-Fi)
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("10.")
    ) {
      return `http://${hostname}:5000`;
    }
    // Production deployed origin (requires backend server.js running at /api/*)
    return window.location.origin;
  }
  return "http://localhost:5000";
};

const BASE_URL = getBaseUrl();

// Fast fetch with timeout helper to ensure the UI never hangs
export const fetchFast = async (url, options = {}, timeoutMs = 4000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
};

// Strictly fetch JSON and reject static SPA HTML fallbacks (e.g. 200 OK index.html)
export const fetchJsonFast = async (url, options = {}, timeoutMs = 4000) => {
  const res = await fetchFast(url, options, timeoutMs);
  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  if (!contentType.includes("application/json")) {
    throw new Error(`Non-JSON response (${contentType || "unknown"}) from ${url} — backend API is not mounted on this origin.`);
  }
  return res.json();
};

export default BASE_URL;
