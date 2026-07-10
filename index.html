import React, { useMemo, useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { Icon, Ic, StatCard } from "../components/ui";
import { VentaModal } from "../components/modals";
import { money, fmtDate } from "../lib/format";
import { errMsg } from "./Clientes";

export default function Ventas({ openClient, toast }) {
  const { ventas, clientes, metaById, addVenta, deleteVenta } = useData();
  const { profile } = useAuth();
  const [modal, setModal] = useState(false);
  const [filter, setFilter] = useState("todas");

  const isAdmin = profile?.role === "admin";
  const canVentas = isAdmin || profile?.perm_ventas;
  const verReportes = isAdmin || profile?.perm_reportes;

  const list = useMemo(() => {
    let l = ventas;
    if (filter === "productos") l = l.filter((v) => v.tipo !== "servicio");
    else if (filter === "servicio") l = l.filter((v) => v.tipo === "servicio");
    return l;
  }, [ventas, filter]);

  const total = list.reduce((a, s) => a + (Number(s.monto) || 0), 0);

  return (
    <div className="stack">
      {verReportes && (
        <div className="stat-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <StatCard label="Total" value={money(total)} />
          <StatCard label="Operaciones" value={list.length} />
        </div>
      )}

      <div className="chips">
        {[["todas", "Todas"], ["productos", "Productos"], ["servicio", "Servicio técnico"]].map(([k, l]) => (
          <button key={k} className={"chip" + (filter === k ? " on" : "")} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>

      {canVentas && (
        <button className="btn-primary" onClick={() => setModal(true)}><Icon d={Ic.plus} size={16} /> Registrar venta</button>
      )}

      <section className="card">
        {list.length === 0 && <p className="muted pad">No hay ventas en esta vista.</p>}
        {list.map((s) => (
          <div key={s.id} className="sale-row">
            <div className="sale-main">
              <button className="sale-cli link" onClick={() => openClient(s.cliente_id)}>{metaById[s.cliente_id]?.nombre || "Cliente eliminado"}</button>
              <div className="sale-detail">{s.detalle} {s.tipo === "servicio" && <span className="tag">Servicio</span>}</div>
              <div className="sale-sub">{fmtDate(s.fecha)} · {s.medio_pago}</div>
            </div>
            <span className="sale-amount">{money(s.monto)}</span>
            {isAdmin && <button className="icon-btn" onClick={() => deleteVenta(s.id).catch((e) => toast(errMsg(e), true))} aria-label="Eliminar"><Icon d={Ic.trash} size={15} /></button>}
          </div>
        ))}
      </section>

      {modal && (
        <VentaModal clientes={clientes} onClose={() => setModal(false)} onSave={async (v) => {
          try { await addVenta(v); setModal(false); toast("Venta registrada"); }
          catch (e) { toast(errMsg(e), true); }
        }} />
      )}
    </div>
  );
}
