// Utilidades de formato y segmentación

const arsFmt = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});
export const money = (n) => arsFmt.format(Number(n) || 0);

export const todayISO = () => new Date().toISOString().slice(0, 10);

export function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return "—";
  return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function daysSince(iso) {
  if (!iso) return null;
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return null;
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}

// Teléfono → número de WhatsApp (Argentina: 549 + número)
export function waNumber(raw) {
  let d = (raw || "").replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("0")) d = d.slice(1);
  if (d.startsWith("549")) return d;
  if (d.startsWith("54")) return "549" + d.slice(2);
  return "549" + d;
}
export function waLink(raw, text) {
  const n = waNumber(raw);
  if (!n) return "";
  const t = text ? "?text=" + encodeURIComponent(text) : "";
  return `https://wa.me/${n}${t}`;
}

// Segmentos de recontacto según días desde la última actividad
export const SEGMENTS = [
  { key: "activo", label: "Activo", color: "#15A34A", max: 30 },
  { key: "tibio", label: "Tibio", color: "#D97706", max: 90 },
  { key: "frio", label: "Frío", color: "#EA580C", max: 180 },
  { key: "riesgo", label: "En riesgo", color: "#DC2626", max: Infinity },
];
export const NUEVO = { key: "nuevo", label: "Sin compras", color: "#64748B" };

export function segmentFor(days) {
  if (days === null || days === undefined) return NUEVO;
  for (const s of SEGMENTS) if (days <= s.max) return s;
  return SEGMENTS[SEGMENTS.length - 1];
}

export function estadoLabel(e) {
  return e === "resuelto" ? "Resuelto" : e === "en_proceso" ? "En proceso" : "Abierto";
}
