import React, { useMemo, useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { Icon, Ic, ClientRow } from "../components/ui";
import { ClienteModal, VentaModal, TicketModal } from "../components/modals";
import { money, fmtDate, waLink, estadoLabel } from "../lib/format";

const DEFAULT_WA = "¡Hola {nombre}! ¿Cómo andás? Te escribo de Tecno3 👋 ¿Necesitás algo por estos días?";

export default function Clientes({ selected, openClient, closeClient, toast }) {
  const { meta } = useData();
  const { profile } = useAuth();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("todos");
  const [modal, setModal] = useState(null);

  const canClientes = profile?.role === "admin" || profile?.perm_clientes;

  const list = useMemo(() => {
    let l = meta;
    if (filter === "empresa") l = l.filter((c) => c.tipo === "empresa");
    else if (filter === "particular") l = l.filter((c) => c.tipo === "particular");
    else if (["activo", "frio", "riesgo", "nuevo"].includes(filter)) l = l.filter((c) => c.seg.key === filter);
    if (q.trim()) {
      const s = q.toLowerCase();
      l = l.filter((c) => c.nombre.toLowerCase().includes(s) || (c.telefono || "").includes(s) || (c.instagram || "").toLowerCase().includes(s));
    }
    return [...l].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  }, [meta, q, filter]);

  if (selected) {
    const c = meta.find((m) => m.id === selected);
    if (!c) { closeClient(); return null; }
    return <ClienteDetail c={c} onBack={closeClient} setModal={setModal} modal={modal} toast={toast} />;
  }

  return (
    <div className="stack">
      <div className="searchbar">
        <Icon d={Ic.search} size={18} />
        <input placeholder="Buscar por nombre, teléfono o Instagram" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="chips">
        {[["todos", "Todos"], ["empresa", "Empresas"], ["particular", "Particulares"], ["activo", "Activos"], ["frio", "Fríos"], ["riesgo", "En riesgo"], ["nuevo", "Sin compras"]].map(([k, l]) => (
          <button key={k} className={"chip" + (filter === k ? " on" : "")} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>

      {canClientes && (
        <button className="btn-primary" onClick={() => setModal({ type: "cliente" })}>
          <Icon d={Ic.plus} size={16} /> Nuevo cliente
        </button>
      )}

      <section className="card">
        {list.length === 0 && <p className="muted pad">No hay clientes que coincidan.</p>}
        {list.map((c) => <ClientRow key={c.id} c={c} onClick={() => openClient(c.id)} showTotal />)}
      </section>

      {modal?.type === "cliente" && (
        <ClienteModalWrapper onClose={() => setModal(null)} toast={toast} />
      )}
    </div>
  );
}

function ClienteModalWrapper({ initial, onClose, toast, onSaved }) {
  const { saveCliente } = useData();
  return (
    <ClienteModal
      initial={initial}
      onClose={onClose}
      onSave={async (c) => {
        try {
          const saved = await saveCliente(c);
          onClose();
          toast("Cliente guardado");
          onSaved && onSaved(saved);
        } catch (e) {
          toast(errMsg(e), true);
        }
      }}
    />
  );
}

function ClienteDetail({ c, onBack, setModal, modal, toast }) {
  const { ventas, tickets, deleteCliente, marcarContactado, addVenta, deleteVenta, addTicket, updateTicket } = useData();
  const { profile } = useAuth();
  const [confirmDel, setConfirmDel] = useState(false);

  const isAdmin = profile?.role === "admin";
  const canVentas = isAdmin || profile?.perm_ventas;
  const canSoporte = isAdmin || profile?.perm_soporte;
  const canClientes = isAdmin || profile?.perm_clientes;

  const cVentas = ventas.filter((v) => v.cliente_id === c.id);
  const cTickets = tickets.filter((t) => t.cliente_id === c.id);
  const wa = waLink(c.telefono, DEFAULT_WA.replace(/{nombre}/g, c.nombre.split(" ")[0]));

  return (
    <div className="stack">
      <button className="btn-back" onClick={onBack}><Icon d={Ic.back} size={18} /> Volver</button>

      <section className="card pad-lg">
        <div className="detail-head">
          <span className="temp-dot big" style={{ background: c.seg.color }} />
          <div style={{ flex: 1 }}>
            <h2 className="detail-name">{c.nombre}</h2>
            <div className="detail-meta">
              <span className="seg-pill" style={{ color: c.seg.color, borderColor: c.seg.color }}>{c.seg.label}</span>
              <span className="tag">{c.tipo === "empresa" ? "Empresa" : "Particular"}</span>
            </div>
          </div>
        </div>

        <div className="detail-info">
          {c.telefono && <div><span className="k">Teléfono</span><span>{c.telefono}</span></div>}
          {c.instagram && <div><span className="k">Instagram</span><span>@{c.instagram}</span></div>}
          {c.email && <div><span className="k">Email</span><span>{c.email}</span></div>}
          <div><span className="k">Última actividad</span><span>{c.lastActivity ? `${fmtDate(c.lastActivity)} (hace ${c.days} d)` : "sin registro"}</span></div>
          <div><span className="k">Total comprado</span><span>{money(c.total)} · {c.count} compras</span></div>
        </div>

        {c.notas && <p className="notas">{c.notas}</p>}

        <div className="detail-actions">
          {wa && <a className="btn-wa" href={wa} target="_blank" rel="noreferrer" onClick={() => marcarContactado(c.id)}><Icon d={Ic.wa} size={16} /> WhatsApp</a>}
          <button className="btn-ghost sm" onClick={() => marcarContactado(c.id).then(() => toast("Marcado como contactado"))}>Contactado hoy</button>
          {canClientes && <button className="btn-ghost sm" onClick={() => setModal({ type: "editar" })}><Icon d={Ic.edit} size={15} /> Editar</button>}
          {isAdmin && <button className="btn-ghost sm danger" onClick={() => setConfirmDel(true)}><Icon d={Ic.trash} size={15} /> Eliminar</button>}
        </div>
        {confirmDel && (
          <div className="confirm">
            ¿Eliminar a {c.nombre} y todo su historial?
            <div className="row gap">
              <button className="btn-danger sm" onClick={async () => { try { await deleteCliente(c.id); onBack(); } catch (e) { toast(errMsg(e), true); } }}>Sí, eliminar</button>
              <button className="btn-ghost sm" onClick={() => setConfirmDel(false)}>Cancelar</button>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-head">
          <h3><Icon d={Ic.cart} size={18} /> Compras</h3>
          {canVentas && <button className="link" onClick={() => setModal({ type: "venta" })}><Icon d={Ic.plus} size={14} /> Registrar</button>}
        </div>
        {cVentas.length === 0 && <p className="muted pad">Todavía no hay compras registradas.</p>}
        {cVentas.map((s) => (
          <div key={s.id} className="sale-row">
            <div className="sale-main">
              <div className="sale-detail">{s.detalle} {s.tipo === "servicio" && <span className="tag">Servicio</span>}</div>
              <div className="sale-sub">{fmtDate(s.fecha)} · {s.medio_pago}</div>
            </div>
            <span className="sale-amount">{money(s.monto)}</span>
            {isAdmin && <button className="icon-btn" onClick={() => deleteVenta(s.id).catch((e) => toast(errMsg(e), true))} aria-label="Eliminar"><Icon d={Ic.trash} size={15} /></button>}
          </div>
        ))}
      </section>

      <section className="card">
        <div className="card-head">
          <h3><Icon d={Ic.wrench} size={18} /> Soporte y pedidos</h3>
          {canSoporte && <button className="link" onClick={() => setModal({ type: "ticket" })}><Icon d={Ic.plus} size={14} /> Nuevo</button>}
        </div>
        {cTickets.length === 0 && <p className="muted pad">Sin registros de soporte.</p>}
        {cTickets.map((t) => (
          <div key={t.id} className="ticket-row static">
            <span className={"badge " + t.estado}>{estadoLabel(t.estado)}</span>
            <div className="ticket-main">
              <div className="ticket-desc">{t.descripcion}</div>
              <div className="ticket-sub">{t.tipo === "pedido" ? "Pedido" : "Soporte"} · {fmtDate(t.fecha)}</div>
            </div>
            {canSoporte && (
              <select className="mini-select" value={t.estado} onChange={(e) => updateTicket(t.id, { estado: e.target.value }).catch((err) => toast(errMsg(err), true))}>
                <option value="abierto">Abierto</option>
                <option value="en_proceso">En proceso</option>
                <option value="resuelto">Resuelto</option>
              </select>
            )}
          </div>
        ))}
      </section>

      {modal?.type === "editar" && <EditWrapper c={c} onClose={() => setModal(null)} toast={toast} />}
      {modal?.type === "venta" && <VentaWrapper clienteId={c.id} onClose={() => setModal(null)} addVenta={addVenta} toast={toast} />}
      {modal?.type === "ticket" && <TicketWrapper clienteId={c.id} onClose={() => setModal(null)} addTicket={addTicket} toast={toast} />}
    </div>
  );
}

function EditWrapper({ c, onClose, toast }) {
  const { saveCliente } = useData();
  return (
    <ClienteModal initial={c} onClose={onClose} onSave={async (data) => {
      try { await saveCliente({ ...data, id: c.id }); onClose(); toast("Cliente actualizado"); }
      catch (e) { toast(errMsg(e), true); }
    }} />
  );
}
function VentaWrapper({ clienteId, onClose, addVenta, toast }) {
  return (
    <VentaModal clientes={[]} fixedCliente={clienteId} onClose={onClose} onSave={async (v) => {
      try { await addVenta(v); onClose(); toast("Venta registrada"); }
      catch (e) { toast(errMsg(e), true); }
    }} />
  );
}
function TicketWrapper({ clienteId, onClose, addTicket, toast }) {
  return (
    <TicketModal clientes={[]} fixedCliente={clienteId} onClose={onClose} onSave={async (t) => {
      try { await addTicket(t); onClose(); toast("Registro creado"); }
      catch (e) { toast(errMsg(e), true); }
    }} />
  );
}

export function errMsg(e) {
  const m = (e?.message || "").toLowerCase();
  if (m.includes("row-level security") || m.includes("permission")) return "No tenés permiso para esta acción.";
  return e?.message || "Ocurrió un error.";
}
