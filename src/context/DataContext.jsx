import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";
import { daysSince, segmentFor } from "../lib/format";

const DataCtx = createContext(null);
export const useData = () => useContext(DataCtx);

export function DataProvider({ children }) {
  const { isActive, user } = useAuth();
  const [clientes, setClientes] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [c, v, t] = await Promise.all([
        supabase.from("clientes").select("*").order("nombre"),
        supabase.from("ventas").select("*").order("fecha", { ascending: false }),
        supabase.from("tickets").select("*").order("fecha", { ascending: false }),
      ]);
      if (c.error) throw c.error;
      if (v.error) throw v.error;
      if (t.error) throw t.error;
      setClientes(c.data || []);
      setVentas(v.data || []);
      setTickets(t.data || []);
    } catch (e) {
      console.error(e);
      setError(e.message || "No se pudieron cargar los datos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isActive) reload();
    else setLoading(false);
  }, [isActive, reload]);

  // ---------- Clientes ----------
  const CLIENTE_COLS = ["nombre", "tipo", "telefono", "instagram", "email", "notas", "ultimo_contacto"];
  const cleanCliente = (c) => {
    const out = {};
    for (const k of CLIENTE_COLS) if (c[k] !== undefined) out[k] = c[k] === "" ? null : c[k];
    return out;
  };
  const saveCliente = async (c) => {
    const payload = cleanCliente(c);
    if (c.id) {
      const { data, error } = await supabase.from("clientes").update(payload).eq("id", c.id).select().single();
      if (error) throw error;
      setClientes((l) => l.map((x) => (x.id === data.id ? data : x)));
      return data;
    } else {
      payload.creado_por = user?.id;
      const { data, error } = await supabase.from("clientes").insert(payload).select().single();
      if (error) throw error;
      setClientes((l) => [...l, data]);
      return data;
    }
  };
  const deleteCliente = async (id) => {
    const { error } = await supabase.from("clientes").delete().eq("id", id);
    if (error) throw error;
    setClientes((l) => l.filter((c) => c.id !== id));
    setVentas((l) => l.filter((v) => v.cliente_id !== id));
    setTickets((l) => l.filter((t) => t.cliente_id !== id));
  };
  const marcarContactado = async (id) => {
    const hoy = new Date().toISOString().slice(0, 10);
    const { data, error } = await supabase.from("clientes").update({ ultimo_contacto: hoy }).eq("id", id).select().single();
    if (error) throw error;
    setClientes((l) => l.map((x) => (x.id === id ? data : x)));
  };

  // ---------- Ventas ----------
  const addVenta = async (v) => {
    const { data, error } = await supabase.from("ventas").insert({ ...v, creado_por: user?.id }).select().single();
    if (error) throw error;
    setVentas((l) => [data, ...l]);
    return data;
  };
  const deleteVenta = async (id) => {
    const { error } = await supabase.from("ventas").delete().eq("id", id);
    if (error) throw error;
    setVentas((l) => l.filter((v) => v.id !== id));
  };

  // ---------- Tickets ----------
  const addTicket = async (t) => {
    const { data, error } = await supabase.from("tickets").insert({ ...t, creado_por: user?.id }).select().single();
    if (error) throw error;
    setTickets((l) => [data, ...l]);
    return data;
  };
  const updateTicket = async (id, patch) => {
    const { data, error } = await supabase.from("tickets").update(patch).eq("id", id).select().single();
    if (error) throw error;
    setTickets((l) => l.map((t) => (t.id === id ? data : t)));
  };
  const deleteTicket = async (id) => {
    const { error } = await supabase.from("tickets").delete().eq("id", id);
    if (error) throw error;
    setTickets((l) => l.filter((t) => t.id !== id));
  };

  // ---------- Importación masiva ----------
  const bulkInsertClientes = async (rows) => {
    const payload = rows.map((r) => ({ ...r, creado_por: user?.id }));
    const { data, error } = await supabase.from("clientes").insert(payload).select();
    if (error) throw error;
    setClientes((l) => [...l, ...(data || [])]);
    return data || [];
  };
  const bulkInsertVentas = async (rows) => {
    const { data, error } = await supabase.from("ventas").insert(rows).select();
    if (error) throw error;
    setVentas((l) => [...(data || []), ...l]);
    return data || [];
  };

  // ---------- Metadatos por cliente ----------
  const meta = useMemo(() => {
    const by = {};
    for (const c of clientes) by[c.id] = { lastPurchase: null, total: 0, count: 0, openTickets: 0 };
    for (const s of ventas) {
      const m = by[s.cliente_id];
      if (!m) continue;
      m.total += Number(s.monto) || 0;
      m.count += 1;
      if (!m.lastPurchase || s.fecha > m.lastPurchase) m.lastPurchase = s.fecha;
    }
    for (const t of tickets) {
      const m = by[t.cliente_id];
      if (m && t.estado !== "resuelto") m.openTickets += 1;
    }
    return clientes.map((c) => {
      const m = by[c.id] || { lastPurchase: null, total: 0, count: 0, openTickets: 0 };
      const lastAct = [m.lastPurchase, c.ultimo_contacto].filter(Boolean).sort().pop() || null;
      const days = daysSince(lastAct);
      return { ...c, ...m, lastActivity: lastAct, days, seg: segmentFor(days) };
    });
  }, [clientes, ventas, tickets]);

  const metaById = useMemo(() => Object.fromEntries(meta.map((m) => [m.id, m])), [meta]);

  const value = {
    clientes, ventas, tickets, meta, metaById, loading, error, reload,
    saveCliente, deleteCliente, marcarContactado,
    addVenta, deleteVenta,
    addTicket, updateTicket, deleteTicket,
    bulkInsertClientes, bulkInsertVentas,
  };
  return <DataCtx.Provider value={value}>{children}</DataCtx.Provider>;
}
