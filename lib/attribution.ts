// Ad-click attribution. On landing, saves the Google/Meta click IDs and UTM tags from the
// URL for 90 days (first-party cookie + localStorage), so a form filled in later — even on
// another page or visit — still carries them into the CRM lead. Used for Google Ads offline
// conversion imports (signed-job revenue → ROAS / value-based bidding).

const KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type Attribution = Partial<Record<(typeof KEYS)[number] | "landing_page" | "captured_at", string>>;

const STORE = "rgmd_attr";
const DAYS = 90;

export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  const q = new URLSearchParams(window.location.search);
  const found: Attribution = {};
  for (const k of KEYS) {
    const v = q.get(k);
    if (v) found[k] = v.slice(0, 300);
  }
  // Only overwrite when this visit came from a tagged link (latest ad click wins).
  if (!Object.keys(found).length) return;
  found.landing_page = window.location.origin + window.location.pathname;
  found.captured_at = new Date().toISOString();
  const json = JSON.stringify(found);
  try { localStorage.setItem(STORE, json); } catch { /* storage blocked */ }
  document.cookie = `${STORE}=${encodeURIComponent(json)}; max-age=${DAYS * 86400}; path=/; SameSite=Lax; Secure`;
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let raw = "";
  try { raw = localStorage.getItem(STORE) || ""; } catch { /* storage blocked */ }
  if (!raw) {
    const m = document.cookie.match(new RegExp(`(?:^|; )${STORE}=([^;]*)`));
    raw = m ? decodeURIComponent(m[1]) : "";
  }
  try {
    const a = JSON.parse(raw) as Attribution;
    if (a.captured_at && Date.now() - Date.parse(a.captured_at) > DAYS * 86400000) return {};
    return a;
  } catch { return {}; }
}
