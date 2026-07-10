import React, { useState } from "react";
import { Modal, Field } from "./ui";
import { todayISO } from "../lib/format";

export function ClienteModal({ initial, onSave, onClose }) {
  const [f, setF] = useState({
    nombre: initial?.nombre || "",
    tipo: initial?.tipo || "particular",
    telefono: initial?.telefono || "",
    instagram: initial?.instagram || "",
    email: initial?.email || "",
    notas: initial?.notas || "",
  });
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const valid = f.nombre.trim().length > 0;

  const save = async () => {
    setBusy(true);
    try {
      await onSave({ ...f, nombre: f.nombre.trim() });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title={initial?.id ? "Editar cliente" : "Nuevo cliente"} onClose={onClose}>
      <Field label="Nombre o empresa">
        <input className="input" value={f.nombre} onChange={(e) => set("nombre", e.target.value)} placeholder="Ej: Ferretería El Tornillo" autoFocus />
      </Field>
      <Field label="Tipo">
        <div className="seg-toggle">
          {[["particular", "Particular"], ["empresa", "Empresa"]].map(([k, l]) => (
            <button key={k} className={f.tipo === k ? "on" : ""} onClick={() => set("tipo", k)}>{l}</button>
          ))}
        </div>
      </Field>
      <Field label="Teléfono / WhatsApp">
        <input className="input" value={f.telefono || ""} onChange={(e) => set("telefono", e.target.value)} placeholder="3476 41-2233" inputMode="tel" />
      </Field>
      <div className="two-col">
        <Field label="Instagram">
          <input className="input" value={f.instagram || ""} onChange={(e) => set("instagram", e.target.value.replace("@", ""))} placeholder="usuario" />
        </Field>
        <Field label="Email">
          <input className="input" value={f.email || ""} onChange={(e) => set("email", e.target.value)} placeholder="correo@..." inputMode="email" />
        </Field>
      </div>
      <Field label="Notas">
        <textarea className="input" rows={3} value={f.notas || ""} onChange={(e) => set("notas", e.target.value)} placeholder="Preferencias, historia, lo que quieras recordar…" />
      </Field>
      <div className="modal-foot">
        <button className="btn-ghost" onClick={onClose}>Cancelar</button>
        <button className="btn-primary" disabled={!valid || busy} onClick={save}>{busy ? "Guardando…" : "Guardar"}</button>
      </div>
    </Modal>
  );
}

export function VentaModal({ clientes, fixedCliente, onSave, onClose }) {
  const [f, setF] = useState({ cliente_id: fixedCliente || "", fecha: todayISO(), detalle: "", monto: "", medio_pago: "Mercado Pago", tipo: "producto" });
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const valid = f.cliente_id && f.detalle.trim() && Number(f.monto) > 0;
  const sorted = [...clientes].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  const save = async () => {
    setBusy(true);
    try {
      await onSave({ ...f, monto: Number(f.monto), detalle: f.detalle.trim() });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title="Registrar venta" onClose={onClose}>
      {!fixedCliente && (
        <Field label="Cliente">
          <select className="input" value={f.cliente_id} onChange={(e) => set("cliente_id", e.target.value)}>
            <option value="">Elegí un cliente…</option>
            {sorted.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </Field>
      )}
      <Field label="Tipo">
        <div className="seg-toggle">
          {[["producto", "Producto"], ["servicio", "Servicio técnico"]].map(([k, l]) => (
            <button key={k} className={f.tipo === k ? "on" : ""} onClick={() => set("tipo", k)}>{l}</button>
          ))}
        </div>
      </Field>
      <Field label="Detalle">
        <input className="input" value={f.detalle} onChange={(e) => set("detalle", e.target.value)} placeholder="Ej: Toner HP 26A + resma A4" autoFocus />
      </Field>
      <div className="two-col">
        <Field label="Monto (ARS)">
          <input className="input" value={f.monto} onChange={(e) => set("monto", e.target.value.replace(/[^\d]/g, ""))} placeholder="0" inputMode="numeric" />
        </Field>
        <Field label="Fecha">
          <input className="input" type="date" value={f.fecha} onChange={(e) => set("fecha", e.target.value)} />
        </Field>
      </div>
      <Field label="Medio de pago">
        <select className="input" value={f.medio_pago} onChange={(e) => set("medio_pago", e.target.value)}>
          {["Mercado Pago", "Efectivo", "Transferencia", "Débito", "Crédito", "Otro"].map((m) => <option key={m}>{m}</option>)}
        </select>
      </Field>
      <div className="modal-foot">
        <button className="btn-ghost" onClick={onClose}>Cancelar</button>
        <button className="btn-primary" disabled={!valid || busy} onClick={save}>{busy ? "Guardando…" : "Guardar"}</button>
      </div>
    </Modal>
  );
}

export function TicketModal({ clientes, fixedCliente, onSave, onClose }) {
  const [f, setF] = useState({ cliente_id: fixedCliente || "", tipo: "soporte", descripcion: "", estado: "abierto", fecha: todayISO() });
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const valid = f.cliente_id && f.descripcion.trim();
  const sorted = [...clientes].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  const save = async () => {
    setBusy(true);
    try {
      await onSave({ ...f, descripcion: f.descripcion.trim() });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title="Nuevo registro" onClose={onClose}>
      {!fixedCliente && (
        <Field label="Cliente">
          <select className="input" value={f.cliente_id} onChange={(e) => set("cliente_id", e.target.value)}>
            <option value="">Elegí un cliente…</option>
            {sorted.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </Field>
      )}
      <Field label="Tipo">
        <div className="seg-toggle">
          {[["soporte", "Soporte técnico"], ["pedido", "Pedido / encargo"]].map(([k, l]) => (
            <button key={k} className={f.tipo === k ? "on" : ""} onClick={() => set("tipo", k)}>{l}</button>
          ))}
        </div>
      </Field>
      <Field label="Descripción">
        <textarea className="input" rows={3} value={f.descripcion} onChange={(e) => set("descripcion", e.target.value)} placeholder="Qué pasó o qué encargó el cliente…" autoFocus />
      </Field>
      <div className="modal-foot">
        <button className="btn-ghost" onClick={onClose}>Cancelar</button>
        <button className="btn-primary" disabled={!valid || busy} onClick={save}>{busy ? "Guardando…" : "Guardar"}</button>
      </div>
    </Modal>
  );
}
