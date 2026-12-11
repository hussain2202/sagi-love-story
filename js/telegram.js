/* ============================================================
   Telegram notifications
   The bot token must NEVER live in this file (the site is public).
   Put the token in a small serverless proxy and set its URL here.
   See README.md → "Notifications".
   ============================================================ */
const TELEGRAM = {
  // e.g. "https://europe-west1-happy-12-12.cloudfunctions.net/notify"
  proxyUrl: "",
  async notify(event, details) {
    const body = { event, details, at: new Date().toISOString() };
    try {
      if (!this.proxyUrl) { console.info("[telegram] proxy not configured yet", body); return { ok: false, reason: "no-proxy" }; }
      const res = await fetch(this.proxyUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      return { ok: res.ok, status: res.status };
    } catch (e) { console.warn("[telegram] failed", e); return { ok: false, reason: String(e) }; }
  }
};
