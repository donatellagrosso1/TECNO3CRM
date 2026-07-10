import React, { useMemo, useState } from "react";
import { useData } from "../context/DataContext";
import { Icon, Ic } from "../components/ui";
import { money, waLink, SEGMENTS, NUEVO } from "../lib/format";

const TEMPLATES = [
  { nombre: "Recontacto general", texto: "¡Hola {nombre}! ¿Cómo andás? Te escribo de Tecno3 👋 Pasamos a saludarte y contarte que tenemos novedades en stock. ¿Necesitás algo por estos días?" },
  { nombre: "Reposición de insumos", texto: "Hola {nombre}, te escribo de Tecno3. Vimos que hace un tiempo no reponés insumos. ¿Querés que te preparemos un presupuesto de toner/cartuchos? Te lo dejamos listo 😉" },
  { nombre: "Servicio técnico", texto: "Hola {nombre}, ¿todo bien con el equipo? Te escribo de Tecno3 por si necesitás una revisión o mantenimiento. Cualquier cosa, quedamos a disposición 🔧" },
];

export default function Recontacto({ openClient, toast }) {
  const { meta, marcarContactado } = useData();
  const [tplIdx, setTplIdx] = useState(0);
  const tpl = TEMPLATES[tplIdx];

  const groups = useMemo(() => {
    const g = { activo: [], tibio: [], frio: [], riesgo: [], nuevo: [] };
    for (const c of meta) (g[c.seg.key] || g.nuevo).push(c);
    for (const k in g) g[k].sort((a, b) => (b.days ?? 99999) - (a.days ?? 99999));
    return g;
  }, [meta]);

  const order = [
    { ...SEGMENTS[3], desc: "Más de 180 días" },
    { ...SEGMENTS[2], desc: "91 a 180 días" },
    { ...SEGMENTS[1], desc: "31 a 90 días" },
    { ...NUEVO, desc: "Sin compras registradas" },
    { ...SEGMENTS[0], desc: "Últimos 30 días" },
  ];

  return (
    <div className="stack">
      <div className="tpl-bar">
        <label className="k" style={{ whiteSpace: "nowrap" }}>Plantilla</label>
        <select className="select" value={tplIdx} onChange={(e) => setTplIdx(Number(e.target.value))} style={{ flex: 1 }}>
          {TEMPLATES.map((t, i) => <option key={i} value={i}>{t.nombre}</option>)}
        </select>
      </div>
      <p className="tpl-preview">{tpl.texto}</p>

      {order.map((seg) => {
        const l = groups[seg.key];
        if (!l || l.length === 0) return null;
        return (
          <section className="card" key={seg.key}>
            <div className="card-head">
              <h3><span className="temp-dot" style={{ background: seg.color }} /> {seg.label} <span className="count-badge">{l.length}</span></h3>
              <span className="muted small">{seg.desc}</span>
            </div>
            {l.map((c) => {
              const txt = tpl.texto.replace(/{nombre}/g, c.nombre.split(" ")[0]);
              const wa = waLink(c.telefono, txt);
              return (
                <div key={c.id} className="rc-row">
                  <button className="rc-main" onClick={() => openClient(c.id)}>
                    <div className="client-name">{c.nombre}</div>
                    <div className="client-sub">{c.days === null ? "sin compras" : `hace ${c.days} d`}{c.total > 0 ? ` · ${money(c.total)}` : ""}</div>
                  </button>
                  {wa && <a className="btn-wa sm" href={wa} target="_blank" rel="noreferrer" onClick={() => marcarContactado(c.id)}><Icon d={Ic.wa} size={15} /></a>}
                  <button className="icon-btn ok" onClick={() => marcarContactado(c.id).then(() => toast("Marcado como contactado"))} title="Marcar contactado">✓</button>
                </div>
              );
            })}
          </section>
        );
      })}
      {meta.length === 0 && <p className="muted pad">Cargá clientes para armar tu campaña de recontacto.</p>}
    </div>
  );
}
