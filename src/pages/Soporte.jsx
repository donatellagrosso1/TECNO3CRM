import React, { useMemo, useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { Icon, Ic, Badge } from "../components/ui";
import { TicketModal } from "../components/modals";
import { fmtDate } from "../lib/format";
import { errMsg } from "./Clientes";

export default function Soporte({ openClient, toast }) {
  const { tickets, clientes, metaById, addTicket, updateTicket, deleteTicket } = useData();
  const { profile } = useAuth();
  const [f, setF] = useState("abiertos");
  const [modal, setModal] = useState(false);

  const isAdmin = profile?.role === "admin";
  const canSoporte = isAdmin || profile?.perm_soporte;

  const list = useMemo(() => {
    let l = tickets;
    if (f === "abiertos") l = l.filter((t) => t.estado !== "resuelto");
    else if (f === "resueltos") l = l.filter((t) => t.estado === "resuelto");
    else if (f === "pedidos") l = l.filter((t) => t.tipo === "pedido");
    return l;
  }, [tickets, f]);

  return (
    <div className="stack">
      <div className="chips">
        {[["abiertos", "Abiertos"], ["todos", "Todos"], ["pedidos", "Pedidos"], ["resueltos", "Resueltos"]].map(([k, l]) => (
          <button key={k} className={"chip" + (f === k ? " on" : "")} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>

      {canSoporte && (
        <button className="btn-primary" onClick={() => setModal(true)}><Icon d={Ic.plus} size={16} /> Nuevo registro</button>
      )}

      <section className="card">
        {list.length === 0 && <p className="muted pad">No hay registros en esta vista.</p>}
        {list.map((t) => (
          <div key={t.id} className="ticket-row static">
            <Badge estado={t.estado} />
            <div className="ticket-main">
              <button className="ticket-cli link" onClick={() => openClient(t.cliente_id)}>{metaById[t.cliente_id]?.nombre || "—"}</button>
              <div className="ticket-desc">{t.descripcion}</div>
              <div className="ticket-sub">{t.tipo === "pedido" ? "Pedido" : "Soporte"} · {fmtDate(t.fecha)}</div>
            </div>
            <div className="col-actions">
              {canSoporte && (
                <select className="mini-select" value={t.estado} onChange={(e) => updateTicket(t.id, { estado: e.target.value }).catch((err) => toast(errMsg(err), true))}>
                  <option value="abierto">Abierto</option>
                  <option value="en_proceso">En proceso</option>
                  <option value="resuelto">Resuelto</option>
                </select>
              )}
              {isAdmin && <button className="icon-btn" onClick={() => deleteTicket(t.id).catch((e) => toast(errMsg(e), true))} aria-label="Eliminar"><Icon d={Ic.trash} size={15} /></button>}
            </div>
          </div>
        ))}
      </section>

      {modal && (
        <TicketModal clientes={clientes} onClose={() => setModal(false)} onSave={async (t) => {
          try { await addTicket(t); setModal(false); toast("Registro creado"); }
          catch (e) { toast(errMsg(e), true); }
        }} />
      )}
    </div>
  );
}
