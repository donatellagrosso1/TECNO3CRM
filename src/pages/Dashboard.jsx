import React, { useMemo } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { Icon, Ic, StatCard, ClientRow, Badge } from "../components/ui";
import { money } from "../lib/format";

export default function Dashboard({ go, openClient, isAdmin }) {
  const { meta, ventas, tickets, metaById, loading } = useData();
  const { profile } = useAuth();
  const verReportes = profile?.role === "admin" || profile?.perm_reportes;

  const stats = useMemo(() => {
    const now = new Date();
    const monthSales = ventas.filter((s) => {
      const d = new Date(s.fecha + "T00:00:00");
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const monthTotal = monthSales.reduce((a, s) => a + (Number(s.monto) || 0), 0);
    const toRecontact = meta.filter((m) => m.days === null || m.days > 90).length;
    const openTickets = tickets.filter((t) => t.estado !== "resuelto").length;
    return { clientes: meta.length, monthTotal, monthSales: monthSales.length, toRecontact, openTickets };
  }, [meta, ventas, tickets]);

  const recontact = useMemo(
    () => meta.filter((m) => m.days === null || m.days > 90).sort((a, b) => (b.days ?? 99999) - (a.days ?? 99999)).slice(0, 6),
    [meta]
  );
  const openT = tickets.filter((t) => t.estado !== "resuelto").slice(0, 5);

  if (loading) return <div className="loading">Cargando…</div>;

  return (
    <div className="stack">
      <div className="stat-grid">
        <StatCard label="Clientes" value={stats.clientes} onClick={() => go("clientes")} />
        {verReportes && (
          <StatCard label="Ventas del mes" value={money(stats.monthTotal)} sub={`${stats.monthSales} operaciones`} onClick={() => go("ventas")} />
        )}
        <StatCard label="Para recontactar" value={stats.toRecontact} accent="#EA580C" onClick={() => go("recontacto")} />
        <StatCard label="Soporte abierto" value={stats.openTickets} accent="#DC2626" onClick={() => go("soporte")} />
      </div>

      {isAdmin && (
        <div className="admin-quick">
          <button className="btn-ghost" onClick={() => go("usuarios")}><Icon d={Ic.shield} size={16} /> Usuarios</button>
          <button className="btn-ghost" onClick={() => go("importar")}><Icon d={Ic.upload} size={16} /> Importar Excel</button>
        </div>
      )}

      <section className="card">
        <div className="card-head">
          <h3><Icon d={Ic.flame} size={18} /> Para recontactar</h3>
          <button className="link" onClick={() => go("recontacto")}>Ver todo</button>
        </div>
        {recontact.length === 0 && <p className="muted pad">Nadie pendiente por ahora 👌</p>}
        {recontact.map((c) => <ClientRow key={c.id} c={c} onClick={() => openClient(c.id)} />)}
      </section>

      <section className="card">
        <div className="card-head">
          <h3><Icon d={Ic.wrench} size={18} /> Soporte abierto</h3>
          <button className="link" onClick={() => go("soporte")}>Ver todo</button>
        </div>
        {openT.length === 0 && <p className="muted pad">Sin pendientes de soporte.</p>}
        {openT.map((t) => (
          <button key={t.id} className="ticket-row" onClick={() => openClient(t.cliente_id)}>
            <Badge estado={t.estado} />
            <div className="ticket-main">
              <div className="ticket-cli">{metaById[t.cliente_id]?.nombre || "—"}</div>
              <div className="ticket-desc">{t.descripcion}</div>
            </div>
            <span className="tag">{t.tipo === "pedido" ? "Pedido" : "Soporte"}</span>
          </button>
        ))}
      </section>
    </div>
  );
}
