import React from "react";
import { money, estadoLabel } from "../lib/format";

export const Ic = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11",
  cart: "M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2M18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2",
  flame: "M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 .5-2S6 10 6 14a6 6 0 0 0 12 0c0-6-6-12-6-12z",
  wrench: "M14 7a4 4 0 0 1-5 5L4 17l3 3 5-5a4 4 0 0 0 5-5l-3 3-2-2 3-3a4 4 0 0 0-1-1z",
  plus: "M12 5v14M5 12h14",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  back: "M15 18l-6-6 6-6",
  x: "M18 6L6 18M6 6l12 12",
  wa: "M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z",
  edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  upload: "M12 21V9M7 14l5-5 5 5M5 3h14",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  shield: "M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z",
};

export function Icon({ d, size = 20, stroke = "currentColor", fill = "none" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon d={Ic.x} size={20} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

export function StatCard({ label, value, sub, accent, onClick }) {
  return (
    <button className="stat" onClick={onClick} style={accent ? { "--accent": accent } : undefined}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </button>
  );
}

export function ClientRow({ c, onClick, showTotal }) {
  return (
    <button className="client-row" onClick={onClick}>
      <span className="temp-dot" style={{ background: c.seg.color }} title={c.seg.label} />
      <div className="client-main">
        <div className="client-name">{c.nombre}</div>
        <div className="client-sub">
          {c.tipo === "empresa" ? "Empresa" : "Particular"}
          {c.days === null ? " · sin compras" : ` · hace ${c.days} d`}
        </div>
      </div>
      {showTotal && c.total > 0 && <span className="client-total">{money(c.total)}</span>}
      <span className="seg-pill" style={{ color: c.seg.color, borderColor: c.seg.color }}>{c.seg.label}</span>
    </button>
  );
}

export function Badge({ estado }) {
  return <span className={"badge " + estado}>{estadoLabel(estado)}</span>;
}

export function EmptyState({ title, children }) {
  return (
    <div className="empty-block">
      <p className="empty-title">{title}</p>
      {children}
    </div>
  );
}
