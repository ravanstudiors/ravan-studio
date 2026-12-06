/** Query param names stripped by middleware (tracking / attribution only). */
const TRACKING_PARAM_NAMES = new Set([
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "dclid",
  "twclid",
  "igshid",
  "mc_cid",
  "mc_eid",
  "mkt_tok",
  "ref_src",
  "ref_url",
  "_ga",
  "_gl",
  "yclid",
  "zanpid",
]);

/** Prefixes for params like utm_source, utm_medium, etc. */
const TRACKING_PARAM_PREFIXES = ["utm_"];

export function isTrackingQueryParam(name: string): boolean {
  const lower = name.toLowerCase();
  if (TRACKING_PARAM_NAMES.has(lower)) return true;
  return TRACKING_PARAM_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

export function stripTrackingParams(searchParams: URLSearchParams): {
  hadTrackingParams: boolean;
  cleanSearch: string;
} {
  let hadTrackingParams = false;
  const clean = new URLSearchParams();

  searchParams.forEach((value, key) => {
    if (isTrackingQueryParam(key)) {
      hadTrackingParams = true;
      return;
    }
    clean.append(key, value);
  });

  const serialized = clean.toString();
  return {
    hadTrackingParams,
    cleanSearch: serialized ? `?${serialized}` : "",
  };
}
