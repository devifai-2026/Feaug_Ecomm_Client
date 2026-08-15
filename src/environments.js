const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

const isBrowser = typeof window !== "undefined";

const isLocalhost =
  isBrowser &&
  (LOCAL_HOSTS.has(window.location.hostname) ||
    window.location.search.includes("localhost"));

/* Shared constants */
const CLOUDINARY_BASE_URL = "https://api.cloudinary.com/v1_1/";
const CLOUD_NAME = "dysh7xusa";
const UPLOAD_PRESET = "chasmabazar";

const EMAILJS = {
  SERVICE_ID: "service_jret1xn",
  TEMPLATE_ID: "template_ekera42",
  PUBLIC_KEY: "iQE_naBgJaNNB85To",
};

/* API origin.
   Set VITE_API_URL to the backend origin — no trailing slash, no /api/v1 —
   e.g. https://feauage-backend.onrender.com. When it is not set we fall back to
   local dev, so a deployed build without the variable fails loudly in the
   console rather than silently calling localhost. */
const API_ORIGIN = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

if (!API_ORIGIN && !isLocalhost) {
  console.error(
    "[config] VITE_API_URL is not set — API calls will target localhost and fail. " +
      "Set it in the deployment environment and rebuild."
  );
}

const BASE = `${API_ORIGIN || "http://localhost:5001"}/api/v1`;

const ENV_CONFIG = {
  local: { BASE_URL: BASE },
  prod: { BASE_URL: BASE },
};
const env_ = isLocalhost ? "local" : "prod";

/* Final env object */
export const env = {
  BASE_URL: ENV_CONFIG[env_].BASE_URL,

  cloudinary: CLOUDINARY_BASE_URL,
  CLOUD_NAME,
  UPLOAD_PRESET,

  EMAILJS_SERVICE_ID: EMAILJS.SERVICE_ID,
  EMAILJS_TEMPLATE_ID: EMAILJS.TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY: EMAILJS.PUBLIC_KEY,

  RAZORPAY_KEY_ID: "rzp_test_SG44kbdRqtUqN8",
};

export const BASE_URL = env.BASE_URL;
