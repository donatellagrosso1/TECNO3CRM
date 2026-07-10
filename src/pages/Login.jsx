import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Field } from "../components/ui";

export default function Login() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("login"); // login | signup
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError("");
    setInfo("");
    if (!email || !password) {
      setError("Completá email y contraseña.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "login") {
        const { error } = await signIn(email.trim(), password);
        if (error) setError(traducirError(error.message));
      } else {
        if (password.length < 6) {
          setError("La contraseña debe tener al menos 6 caracteres.");
          setBusy(false);
          return;
        }
        const { error } = await signUp(email.trim(), password, nombre.trim());
        if (error) setError(traducirError(error.message));
        else setInfo("Cuenta creada. Si Supabase pide confirmar el email, revisá tu correo. Después, un administrador debe activarte.");
      }
    } catch (e) {
      setError("Ocurrió un error. Probá de nuevo.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="empty-mark">T3</div>
          <h1 className="auth-title">Tecno3 CRM</h1>
          <p className="auth-sub">{mode === "login" ? "Ingresá a tu cuenta" : "Creá tu cuenta"}</p>
        </div>

        <div className="auth-form" onKeyDown={(e) => e.key === "Enter" && submit()}>
          {mode === "signup" && (
            <Field label="Nombre">
              <input className="input" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" />
            </Field>
          )}
          <Field label="Email">
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.com" autoComplete="email" />
          </Field>
          <Field label="Contraseña">
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete={mode === "login" ? "current-password" : "new-password"} />
          </Field>

          {error && <div className="auth-error">{error}</div>}
          {info && <div className="auth-note">{info}</div>}

          <button className="btn-primary full" style={{ justifyContent: "center" }} onClick={submit} disabled={busy}>
            {busy ? "Un momento…" : mode === "login" ? "Entrar" : "Crear cuenta"}
          </button>
        </div>

        <div className="auth-switch">
          {mode === "login" ? (
            <>¿No tenés cuenta? <button className="link" onClick={() => { setMode("signup"); setError(""); }}>Registrate</button></>
          ) : (
            <>¿Ya tenés cuenta? <button className="link" onClick={() => { setMode("login"); setError(""); }}>Iniciá sesión</button></>
          )}
        </div>
      </div>
    </div>
  );
}

function traducirError(msg = "") {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "Email o contraseña incorrectos.";
  if (m.includes("already registered") || m.includes("already been registered")) return "Ese email ya está registrado.";
  if (m.includes("email not confirmed")) return "Tenés que confirmar tu email antes de entrar.";
  return msg;
}
