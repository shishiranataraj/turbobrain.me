// Holiday theme switch: on from Dec 1 through Jan 6, then the site goes back to normal by itself.
// Preview any time with ?holiday=1 (force on) or ?holiday=0 (force off).
export function isHolidaySeason(now = new Date()) {
  if (typeof window !== "undefined") {
    const force = new URLSearchParams(window.location.search).get("holiday");
    if (force === "1") return true;
    if (force === "0") return false;
  }
  const m = now.getMonth(); // 0 = Jan, 11 = Dec
  const d = now.getDate();
  return m === 11 || (m === 0 && d <= 6);
}
