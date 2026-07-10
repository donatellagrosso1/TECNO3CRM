import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { Icon, Ic } from "../components/ui";

const PERMS = [
  ["perm_clientes", "Clientes"],
  ["perm_ventas", "Ventas"],
  ["perm_soporte", "Soporte"],
  ["perm_reportes", "Reportes"],
];

export default function Usuarios({ toast }) {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("profiles").select("*").order("created_at");
    if (error) setError(error.message);
    else setRows(data || []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const patch = async (id, changes) => {
    // Actualización optimista
    setRows((l) => l.map((r) => (r.id === id ? { ...r, ...changes } : r)));
    const { error } = await supabase.from("profiles").update(changes).eq("id", id);
    if (error) {
      toast("No se pudo guardar el cambio", true);
      load();
    } else {
      toast("Cambios guardados");
    }
  };

  if (loading) return <div className="loading">Cargando usuarios…</div>;
  if (error) return <p className="muted pad">Error: {error}</p>;

  const pendientes = rows.filter((r) => !r.activo);
  const activos = rows.filter((r) => r.activo);

  return (
    <div className="stack">
      <p className="muted small" style={{ margin: 0 }}>
        Activá a cada empleado y elegí qué funciones puede usar. Los empleados nunca pueden borrar registros: eso queda solo para administradores.
      </p>

      {pendientes.length > 0 && (
        <section className="card">
          <div className="card-head"><h3><Icon d={Ic.users} size={18} /> Pendientes de activación <span className="count-badge">{pendientes.length}</span></h3></div>
          {pendientes.map((r) => <UserCard key={r.id} r={r} me={user?.id} onPatch={patch} />)}
        </section>
      )}

      <section className="card">
        <div className="card-head"><h3><Icon d={Ic.shield} size={18} /> Usuarios activos <span className="count-badge">{activos.length}</span></h3></div>
        {activos.length === 0 && <p className="muted pad">Todavía no hay usuarios activos.</p>}
        {activos.map((r) => <UserCard key={r.id} r={r} me={user?.id} onPatch={patch} />)}
      </section>
    </div>
  );
}

function UserCard({ r, me, onPatch }) {
  const isMe = r.id === me;
  const isAdmin = r.role === "admin";
  return (
    <div className="user-card">
      <div className="user-head">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="user-name">{r.nombre || "(sin nombre)"} {isMe && <span className="tag">vos</span>}</div>
          <div className="user-mail">{r.email}</div>
        </div>
        <span className={"role-pill " + r.role}>{isAdmin ? "Admin" : "Empleado"}</span>
        {!r.activo && <span className="pending-tag">Pendiente</span>}
      </div>

      {!isAdmin && (
        <div className="perm-grid">
          {PERMS.map(([key, label]) => (
            <label className="perm-toggle" key={key}>
              {label}
              <span className="switch">
                <input type="checkbox" checked={!!r[key]} onChange={(e) => onPatch(r.id, { [key]: e.target.checked })} />
                <span className="slider" />
              </span>
            </label>
          ))}
        </div>
      )}

      <div className="user-actions">
        <label className="perm-toggle" style={{ flex: 1 }}>
          Cuenta activa
          <span className="switch">
            <input type="checkbox" checked={!!r.activo} disabled={isMe} onChange={(e) => onPatch(r.id, { activo: e.target.checked })} />
            <span className="slider" />
          </span>
        </label>
        {!isMe && (
          isAdmin ? (
            <button className="btn-ghost sm" onClick={() => onPatch(r.id, { role: "empleado" })}>Quitar admin</button>
          ) : (
            <button className="btn-ghost sm" onClick={() => onPatch(r.id, { role: "admin", activo: true })}>Hacer admin</button>
          )
        )}
      </div>
    </div>
  );
}
