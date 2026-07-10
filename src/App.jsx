import React, { useState, useCallback } from "react";
import { useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { Icon, Ic } from "./components/ui";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Ventas from "./pages/Ventas";
import Recontacto from "./pages/Recontacto";
import Soporte from "./pages/Soporte";
import Usuarios from "./pages/Usuarios";
import Importar from "./pages/Importar";

const PRIMARY = [
  { key: "inicio", label: "Inicio", d: Ic.home },
  { key: "clientes", label: "Clientes", d: Ic.users },
  { key: "ventas", label: "Ventas", d: Ic.cart },
  { key: "recontacto", label: "Recontacto", d: Ic.flame },
  { key: "soporte", label: "Soporte", d: Ic.wrench },
];
const ADMIN_EXTRA = [
  { key: "usuarios", label: "Usuarios", d: Ic.shield },
  { key: "importar", label: "Importar", d: Ic.upload },
];

export default function App() {
  const { loading, session, profile, isActive, signOut, refreshProfile } = useAuth();

  if (loading) return <div className="loading" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>Cargando…</div>;
  if (!session) return <Login />;

  if (session && !profile) {
    return (
      <div className="auth-wrap">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="empty-mark" style={{ margin: "0 auto 14px" }}>T3</div>
          <h2 className="auth-title">Casi listo</h2>
          <p className="auth-sub">Estamos preparando tu cuenta. Si esto tarda, actualizá.</p>
          <div className="row gap" style={{ justifyContent: "center", marginTop: 16 }}>
            <button className="btn-primary" onClick={refreshProfile}>Actualizar</button>
            <button className="btn-ghost" onClick={signOut}>Salir</button>
          </div>
        </div>
      </div>
    );
  }

  if (!isActive) {
    return (
      <div className="auth-wrap">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="empty-mark" style={{ margin: "0 auto 14px" }}>T3</div>
          <h2 className="auth-title">Cuenta pendiente</h2>
          <p className="auth-sub">Tu cuenta está creada pero un administrador todavía no la activó. Cuando te activen, vas a poder entrar.</p>
          <div className="row gap" style={{ justifyContent: "center", marginTop: 16 }}>
            <button className="btn-ghost" onClick={refreshProfile}>Revisar de nuevo</button>
            <button className="btn-ghost" onClick={signOut}>Salir</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <DataProvider>
      <Shell />
    </DataProvider>
  );
}

function Shell() {
  const { profile, signOut } = useAuth();
  const isAdmin = profile?.role === "admin";
  const [view, setView] = useState("inicio");
  const [selected, setSelected] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);

  const toast = useCallback((msg, isErr = false) => {
    setToastMsg({ msg, isErr });
    setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const go = (v) => { setSelected(null); setView(v); };
  const openClient = (id) => { setView("clientes"); setSelected(id); };
  const closeClient = () => setSelected(null);

  const navItems = isAdmin ? [...PRIMARY, ...ADMIN_EXTRA] : PRIMARY;
  const title = navItems.find((n) => n.key === view)?.label || "Tecno3";

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">T3</div>
          <div>
            <div className="brand-name">Tecno3</div>
            <div className="brand-sub">CRM</div>
          </div>
        </div>
        <nav className="side-nav">
          {navItems.map((n) => (
            <button key={n.key} className={"side-link" + (view === n.key ? " active" : "")} onClick={() => go(n.key)}>
              <Icon d={n.d} size={19} /><span>{n.label}</span>
            </button>
          ))}
        </nav>
        <div className="side-foot">
          <div className="side-user"><b>{profile?.nombre || profile?.email}</b>{isAdmin ? "Administradora" : "Empleado/a"}</div>
          <button className="btn-ghost sm" onClick={signOut}><Icon d={Ic.logout} size={16} /> Cerrar sesión</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-title">{title}</div>
          <button className="icon-btn" onClick={signOut} aria-label="Cerrar sesión" style={{ display: "grid" }}>
            <Icon d={Ic.logout} size={20} />
          </button>
        </header>

        <div className="content">
          {view === "inicio" && <Dashboard go={go} openClient={openClient} isAdmin={isAdmin} />}
          {view === "clientes" && <Clientes selected={selected} openClient={openClient} closeClient={closeClient} toast={toast} />}
          {view === "ventas" && <Ventas openClient={openClient} toast={toast} />}
          {view === "recontacto" && <Recontacto openClient={openClient} toast={toast} />}
          {view === "soporte" && <Soporte openClient={openClient} toast={toast} />}
          {view === "usuarios" && isAdmin && <Usuarios toast={toast} />}
          {view === "importar" && isAdmin && <Importar toast={toast} />}
        </div>
      </main>

      <nav className="tabbar">
        {PRIMARY.map((n) => (
          <button key={n.key} className={"tab" + (view === n.key ? " active" : "")} onClick={() => go(n.key)}>
            <Icon d={n.d} size={22} /><span>{n.label}</span>
          </button>
        ))}
      </nav>

      {toastMsg && <div className={"toast" + (toastMsg.isErr ? " err" : "")}>{toastMsg.msg}</div>}
    </div>
  );
}
