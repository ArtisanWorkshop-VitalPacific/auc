export function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "").slice(0, 10);
}

export function formatPhone(value) {
  const d = digitsOnly(value);
  if (!d) return "";
  if (d.length < 4) return `(${d}`;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/** US number. 555-01xx is reserved and matches the Solv "invalid" screen. */
export function isValidPhone(value) {
  const d = digitsOnly(value);
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(d)) return false;
  if (d.slice(3, 8) === "55501") return false;
  return true;
}

export function formatDob(value) {
  const d = String(value || "").replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

export function isValidDob(value) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value || "");
  if (!m) return false;
  const month = Number(m[1]);
  const day = Number(m[2]);
  const year = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2024) return false;
  const dt = new Date(year, month - 1, day);
  return dt.getFullYear() === year && dt.getMonth() === month - 1 && dt.getDate() === day;
}
