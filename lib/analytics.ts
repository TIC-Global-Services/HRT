// GA4 and Microsoft Clarity. Call loadAnalytics() only after the visitor accepts cookies.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

let loaded = false;

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  const w = window as AnalyticsWindow;

  if (GA_ID) {
    w.dataLayer = w.dataLayer || [];
    // gtag.js expects the `arguments` object here, not an array
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }

  if (CLARITY_ID) {
    const clarity: NonNullable<AnalyticsWindow["clarity"]> = (...args) => {
      (clarity.q = clarity.q || []).push(args);
    };
    w.clarity = w.clarity || clarity;
    w.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
  }
}

// Removes analytics cookies. Returns true if scripts are running and a reload is needed to stop them.
export function disableAnalytics() {
  const host = window.location.hostname;
  const rootDomain = host.split(".").slice(-2).join(".");

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (!/^(_ga|_gid|_cl)/.test(name)) return;
    ["", `; domain=${host}`, `; domain=.${rootDomain}`].forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    });
  });

  return loaded && Boolean(GA_ID || CLARITY_ID);
}
