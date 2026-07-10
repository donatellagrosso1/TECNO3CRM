import React, { useRef, useState } from "react";
import * as XLSX from "xlsx";
import { useData } from "../context/DataContext";
import { Icon, Ic, Field } from "../components/ui";
import { todayISO } from "../lib/format";
import { errMsg } from "./Clientes";

const TARGETS = {
  clientes: {
    label: "Clientes",
    fields: [
      ["nombre", "Nombre / Empresa", true],
      ["telefono", "Teléfono", false],
      ["instagram", "Instagram", false],
      ["email", "Email", false],
      ["notas", "Notas", false],
    ],
  },
  ventas: {
    label: "Ventas / Servicio técnico",
    fields: [
      ["cliente", "Cliente (nombre)", true],
      ["fecha", "Fecha", false],
      ["detalle", "Detalle", false],
      ["monto", "Monto", true],
      ["medio_pago", "Medio de pago", false],
    ],
  },
};

export default function Importar({ toast }) {
  const { clientes, bulkInsertClientes, bulkInsertVentas } = useData();
  const [rows, setRows] = useState([]);
  const [cols, setCols] = useState([]);
  const [target, setTarget] = useState("clientes");
  const [map, setMap] = useState({});
  const [ventaTipo, setVentaTipo] = useState("producto");
  const [autoCrear, setAutoCrear] = useState(true);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  const onFile = async (file) => {
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: "array", cellDates: true });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(ws, { defval: "", raw: false });
      if (json.length === 0) { toast("El archivo no tiene datos", true); return; }
      const columns = Object.keys(json[0]);
      setRows(json);
      setCols(columns);
      // Auto-mapeo por nombres parecidos
      const guess = {};
      const fields = TARGETS[target].fields;
      for (const [key] of fields) {
        const found = columns.find((c) => normalize(c).includes(normalize(key)) || (key === "cliente" && normalize(c).includes("client")) || (key === "monto" && (normalize(c).includes("total") || normalize(c).includes("import") || normalize(c).includes("precio"))));
        if (found) guess[key] = found;
      }
      setMap(guess);
    } catch (e) {
      toast("No se pudo leer el archivo. ¿Es un Excel o CSV válido?", true);
    }
  };

  const changeTarget = (t) => {
    setTarget(t);
    setMap({});
  };

  const preview = rows.slice(0, 5);
  const requiredOk = TARGETS[target].fields.filter((f) => f[2]).every((f) => map[f[0]]);

  const doImport = async () => {
    setBusy(true);
    try {
      if (target === "clientes") {
        const payload = rows.map((r) => ({
          nombre: String(getVal(r, map.nombre)).trim() || "Sin nombre",
          telefono: str(getVal(r, map.telefono)),
          instagram: str(getVal(r, map.instagram)).replace("@", ""),
          email: str(getVal(r, map.email)),
          notas: str(getVal(r, map.notas)),
          tipo: "particular",
        })).filter((c) => c.nombre && c.nombre !== "Sin nombre");
        if (payload.length === 0) { toast("No se encontraron nombres válidos", true); setBusy(false); return; }
        await bulkInsertClientes(payload);
        toast(`${payload.length} clientes importados`);
        reset();
      } else {
        // Ventas: matchear cliente por nombre
        const byName = {};
        for (const c of clientes) byName[normalize(c.nombre)] = c.id;
        const missing = new Set();
        for (const r of rows) {
          const nm = str(getVal(r, map.cliente)).trim();
          if (nm && !byName[normalize(nm)]) missing.add(nm);
        }
        if (missing.size > 0 && autoCrear) {
          const nuevos = [...missing].map((nombre) => ({ nombre, tipo: "particular" }));
          const created = await bulkInsertClientes(nuevos);
          for (const c of created) byName[normalize(c.nombre)] = c.id;
        }
        const ventas = [];
        let sinCliente = 0;
        for (const r of rows) {
          const nm = str(getVal(r, map.cliente)).trim();
          const cliente_id = byName[normalize(nm)];
          if (!cliente_id) { sinCliente++; continue; }
          ventas.push({
            cliente_id,
            fecha: parseDate(getVal(r, map.fecha)),
            detalle: str(getVal(r, map.detalle)) || "(importado)",
            monto: parseNum(getVal(r, map.monto)),
            medio_pago: str(getVal(r, map.medio_pago)) || "Otro",
            tipo: ventaTipo,
          });
        }
        if (ventas.length === 0) { toast("No se pudo asociar ninguna venta a un cliente", true); setBusy(false); return; }
        await bulkInsertVentas(ventas);
        toast(`${ventas.length} ventas importadas${sinCliente ? ` (${sinCliente} sin cliente, omitidas)` : ""}`);
        reset();
      }
    } catch (e) {
      toast(errMsg(e), true);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => { setRows([]); setCols([]); setMap({}); if (fileRef.current) fileRef.current.value = ""; };

  return (
    <div className="stack">
      <p className="muted small" style={{ margin: 0 }}>
        Subí el Excel (.xlsx) o CSV que exportaste de tu sistema. Después indicá qué columna corresponde a cada dato y revisá la vista previa antes de importar.
      </p>

      <div className="chips">
        {Object.entries(TARGETS).map(([k, v]) => (
          <button key={k} className={"chip" + (target === k ? " on" : "")} onClick={() => changeTarget(k)}>{v.label}</button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="drop" onClick={() => fileRef.current?.click()}>
          <Icon d={Ic.upload} size={28} />
          <p style={{ margin: "8px 0 0" }}>Tocá para elegir tu archivo (.xlsx o .csv)</p>
        </div>
      ) : (
        <section className="card pad-lg">
          <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
            <b>{rows.length} filas detectadas</b>
            <button className="link" onClick={reset}>Cambiar archivo</button>
          </div>

          {TARGETS[target].fields.map(([key, label, req]) => (
            <div className="map-row" key={key}>
              <span className="k">{label}{req && " *"}</span>
              <select className="select" value={map[key] || ""} onChange={(e) => setMap((m) => ({ ...m, [key]: e.target.value }))}>
                <option value="">— ninguna —</option>
                {cols.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          ))}

          {target === "ventas" && (
            <>
              <Field label="Tipo de estas ventas">
                <div className="seg-toggle" style={{ marginTop: 4 }}>
                  {[["producto", "Productos"], ["servicio", "Servicio técnico"]].map(([k, l]) => (
                    <button key={k} className={ventaTipo === k ? "on" : ""} onClick={() => setVentaTipo(k)}>{l}</button>
                  ))}
                </div>
              </Field>
              <label className="perm-toggle" style={{ marginTop: 10 }}>
                Crear clientes que no existan todavía
                <span className="switch">
                  <input type="checkbox" checked={autoCrear} onChange={(e) => setAutoCrear(e.target.checked)} />
                  <span className="slider" />
                </span>
              </label>
            </>
          )}

          <div style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="preview-table">
              <thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>
                {preview.map((r, i) => <tr key={i}>{cols.map((c) => <td key={c}>{String(r[c])}</td>)}</tr>)}
              </tbody>
            </table>
          </div>

          <div className="modal-foot" style={{ marginTop: 16 }}>
            <button className="btn-primary" disabled={!requiredOk || busy} onClick={doImport}>
              {busy ? "Importando…" : `Importar ${rows.length} filas`}
            </button>
          </div>
          {!requiredOk && <p className="muted small" style={{ textAlign: "right", margin: 0 }}>Asigná las columnas marcadas con *</p>}
        </section>
      )}

      <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" style={{ display: "none" }}
        onChange={(e) => e.target.files[0] && onFile(e.target.files[0])} />
    </div>
  );
}

function normalize(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }
function getVal(row, col) { return col ? row[col] : ""; }
function str(v) { return v === null || v === undefined ? "" : String(v).trim(); }
function parseNum(v) {
  if (typeof v === "number") return v;
  const n = String(v || "").replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const f = parseFloat(n);
  return isNaN(f) ? 0 : f;
}
function parseDate(v) {
  if (v instanceof Date && !isNaN(v)) return v.toISOString().slice(0, 10);
  const s = String(v || "").trim();
  // dd/mm/yyyy
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
  if (m) {
    let [, d, mo, y] = m;
    if (y.length === 2) y = "20" + y;
    return `${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  const d2 = new Date(s);
  if (!isNaN(d2)) return d2.toISOString().slice(0, 10);
  return todayISO();
}
