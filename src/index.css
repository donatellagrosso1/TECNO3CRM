@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

* { box-sizing: border-box; }
:root {
  --bg:#EDF0F5; --surface:#FFFFFF; --surface2:#F6F8FB;
  --ink:#111621; --ink-soft:#5B6577; --line:#E4E9F0;
  --brand:#3E56AC; --brand2:#5468C4; --accent:#7B93DE;
  --radius:14px; --shadow:0 1px 2px rgba(16,22,33,.05), 0 6px 20px rgba(16,22,33,.04);
  --font-body:'Inter',system-ui,-apple-system,sans-serif;
  --font-head:'Space Grotesk','Inter',system-ui,sans-serif;
}
html,body,#root { height:100%; margin:0; }
body { font-family:var(--font-body); color:var(--ink); background:var(--bg); -webkit-font-smoothing:antialiased; }
button { font-family:inherit; cursor:pointer; border:none; background:none; color:inherit; }
input,textarea,select { font-family:inherit; font-size:15px; }
a { color:inherit; }

.app { display:flex; min-height:100vh; }

/* ---- Sidebar (desktop) ---- */
.sidebar { display:none; }
@media (min-width:900px){
  .sidebar { display:flex; flex-direction:column; width:230px; background:var(--surface);
    border-right:1px solid var(--line); padding:20px 14px; position:sticky; top:0; height:100vh; }
}
.brand { display:flex; align-items:center; gap:11px; padding:4px 8px 20px; }
.brand-mark { width:40px; height:40px; border-radius:11px; display:grid; place-items:center;
  background:linear-gradient(135deg,var(--brand),var(--accent)); color:#fff; font-family:var(--font-head);
  font-weight:700; font-size:16px; letter-spacing:.5px; }
.brand-name { font-family:var(--font-head); font-weight:700; font-size:18px; }
.brand-sub { font-size:12px; color:var(--ink-soft); letter-spacing:2px; text-transform:uppercase; }
.side-nav { display:flex; flex-direction:column; gap:3px; flex:1; }
.side-link { display:flex; align-items:center; gap:11px; padding:11px 12px; border-radius:10px;
  color:var(--ink-soft); font-weight:500; font-size:14.5px; text-align:left; transition:.12s; }
.side-link:hover { background:var(--surface2); color:var(--ink); }
.side-link.active { background:var(--brand); color:#fff; }
.side-foot { display:flex; flex-direction:column; gap:6px; padding-top:14px; border-top:1px solid var(--line); }
.side-user { font-size:12.5px; color:var(--ink-soft); padding:0 8px 8px; }
.side-user b { color:var(--ink); display:block; font-size:13.5px; }

/* ---- Main ---- */
.main { flex:1; min-width:0; display:flex; flex-direction:column; padding-bottom:76px; }
@media (min-width:900px){ .main { padding-bottom:0; } }
.topbar { position:sticky; top:0; z-index:10; display:flex; align-items:center; justify-content:space-between;
  padding:14px 16px; background:rgba(237,240,245,.9); backdrop-filter:blur(8px); border-bottom:1px solid var(--line); }
.topbar-title { font-family:var(--font-head); font-weight:700; font-size:20px; }
.content { padding:16px; max-width:840px; width:100%; margin:0 auto; }
@media (min-width:900px){ .content { padding:22px; } }
.loading { padding:40px; text-align:center; color:var(--ink-soft); }
.stack { display:flex; flex-direction:column; gap:14px; }
.row { display:flex; align-items:center; }
.row.gap { gap:10px; flex-wrap:wrap; }

/* ---- Botones ---- */
.btn-primary { display:inline-flex; align-items:center; gap:7px; background:var(--brand); color:#fff;
  padding:11px 16px; border-radius:11px; font-weight:600; font-size:14.5px; transition:.12s; }
.btn-primary:hover { background:#2f2a8c; }
.btn-primary:disabled { opacity:.45; cursor:not-allowed; }
.btn-ghost { display:inline-flex; align-items:center; gap:7px; background:var(--surface); color:var(--ink);
  padding:11px 15px; border-radius:11px; font-weight:600; font-size:14px; border:1px solid var(--line); transition:.12s; }
.btn-ghost:hover { background:var(--surface2); }
.btn-ghost.full { width:100%; justify-content:center; }
.btn-ghost.danger { color:#DC2626; }
.btn-danger { background:#DC2626; color:#fff; padding:9px 14px; border-radius:10px; font-weight:600; }
.sm { padding:8px 12px !important; font-size:13px !important; }
.btn-back { display:inline-flex; align-items:center; gap:5px; color:var(--ink-soft); font-weight:600; font-size:14px; padding:2px 0; }
.btn-back:hover { color:var(--ink); }
.link { color:var(--brand2); font-weight:600; font-size:13.5px; }
.link:hover { text-decoration:underline; }
.icon-btn { display:grid; place-items:center; width:34px; height:34px; border-radius:9px; color:var(--ink-soft); flex-shrink:0; }
.icon-btn:hover { background:var(--surface2); color:var(--ink); }
.icon-btn.ok { color:#15A34A; font-weight:700; }
.btn-wa { display:inline-flex; align-items:center; gap:7px; background:#25D366; color:#fff; padding:10px 14px;
  border-radius:11px; font-weight:600; font-size:14px; text-decoration:none; }
.btn-wa.sm { padding:8px; border-radius:10px; }
.btn-wa:hover { filter:brightness(.96); }

/* ---- Stats ---- */
.stat-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
@media (min-width:640px){ .stat-grid { grid-template-columns:repeat(4,1fr); } }
.stat { --accent:var(--brand); text-align:left; background:var(--surface); border:1px solid var(--line);
  border-radius:var(--radius); padding:15px; box-shadow:var(--shadow); transition:.12s; }
.stat:hover { transform:translateY(-1px); }
.stat-value { font-family:var(--font-head); font-weight:700; font-size:22px; color:var(--accent); line-height:1.1; }
.stat-label { font-size:12.5px; color:var(--ink-soft); margin-top:5px; font-weight:500; }
.stat-sub { font-size:11.5px; color:var(--ink-soft); margin-top:2px; opacity:.8; }

/* ---- Cards ---- */
.card { background:var(--surface); border:1px solid var(--line); border-radius:var(--radius); box-shadow:var(--shadow); overflow:hidden; }
.card-head { display:flex; align-items:center; justify-content:space-between; padding:14px 15px 10px; }
.card-head h3 { font-family:var(--font-head); font-size:15px; font-weight:600; margin:0; display:flex; align-items:center; gap:8px; }
.card-head .count { background:var(--surface2); color:var(--ink-soft); font-size:12px; font-weight:600; padding:1px 8px; border-radius:20px; font-family:var(--font-body); }
.pad { padding:14px 15px; }
.pad-lg { padding:18px; }
.muted { color:var(--ink-soft); }
.small { font-size:12.5px; }

/* ---- Filas ---- */
.client-row, .ticket-row, .sale-row, .rc-row { display:flex; align-items:center; gap:11px; padding:12px 15px;
  border-top:1px solid var(--line); text-align:left; width:100%; transition:.1s; }
.client-row:hover, .ticket-row:not(.static):hover { background:var(--surface2); }
.temp-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
.temp-dot.big { width:16px; height:16px; }
.client-main { flex:1; min-width:0; }
.client-name { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.client-sub { font-size:12.5px; color:var(--ink-soft); margin-top:1px; }
.client-total { font-family:var(--font-head); font-weight:600; font-size:13.5px; color:var(--ink); white-space:nowrap; }
.seg-pill { font-size:11px; font-weight:600; padding:2px 9px; border-radius:20px; border:1px solid; white-space:nowrap; }

/* ---- Detalle ---- */
.detail-head { display:flex; align-items:flex-start; gap:12px; margin-bottom:16px; }
.detail-name { font-family:var(--font-head); font-size:22px; font-weight:700; margin:0 0 6px; line-height:1.15; }
.detail-meta { display:flex; gap:7px; flex-wrap:wrap; align-items:center; }
.tag { font-size:11.5px; font-weight:600; color:var(--ink-soft); background:var(--surface2); padding:2px 9px; border-radius:20px; }
.detail-info { display:flex; flex-direction:column; gap:8px; padding:14px 0; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.detail-info > div { display:flex; justify-content:space-between; gap:12px; font-size:14px; }
.detail-info .k { color:var(--ink-soft); }
.k { font-size:13px; color:var(--ink-soft); font-weight:500; }
.notas { background:var(--surface2); border-radius:10px; padding:11px 13px; font-size:13.5px; margin:14px 0 0; }
.detail-actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:16px; }
.confirm { margin-top:14px; background:#FEF2F2; border:1px solid #FECACA; border-radius:11px; padding:13px; font-size:13.5px; color:#991B1B; display:flex; flex-direction:column; gap:10px; }

/* ---- Ventas ---- */
.sale-main { flex:1; min-width:0; }
.sale-cli { display:block; font-weight:600; font-size:14.5px; margin-bottom:1px; text-align:left; }
.sale-detail { font-size:14px; }
.sale-sub { font-size:12px; color:var(--ink-soft); margin-top:1px; }
.sale-amount { font-family:var(--font-head); font-weight:600; font-size:14.5px; white-space:nowrap; }

/* ---- Tickets ---- */
.ticket-row.static { cursor:default; }
.ticket-main { flex:1; min-width:0; }
.ticket-cli { font-weight:600; font-size:14px; text-align:left; }
.ticket-desc { font-size:13.5px; overflow:hidden; text-overflow:ellipsis; }
.ticket-sub { font-size:11.5px; color:var(--ink-soft); margin-top:2px; }
.badge { font-size:10.5px; font-weight:700; padding:3px 8px; border-radius:7px; white-space:nowrap; text-transform:uppercase; letter-spacing:.3px; flex-shrink:0; }
.badge.abierto { background:#FEF2F2; color:#DC2626; }
.badge.en_proceso { background:#FFF7ED; color:#EA580C; }
.badge.resuelto { background:#F0FDF4; color:#15A34A; }
.col-actions { display:flex; align-items:center; gap:4px; }
.mini-select { font-size:12px; padding:5px 7px; border-radius:8px; border:1px solid var(--line); background:var(--surface); color:var(--ink); }

/* ---- Recontacto ---- */
.tpl-bar { display:flex; align-items:center; gap:10px; background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:10px 12px; }
.tpl-preview { background:var(--surface); border:1px dashed var(--line); border-radius:11px; padding:11px 13px; font-size:13px; color:var(--ink-soft); margin:0; }
.rc-main { flex:1; min-width:0; text-align:left; }
.count-badge { background:var(--surface2); color:var(--ink-soft); font-size:12px; font-weight:600; padding:1px 8px; border-radius:20px; }

/* ---- Chips / buscador ---- */
.searchbar { display:flex; align-items:center; gap:9px; background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:0 13px; color:var(--ink-soft); }
.searchbar input { flex:1; border:none; outline:none; padding:12px 0; background:none; color:var(--ink); }
.chips { display:flex; gap:7px; overflow-x:auto; padding-bottom:2px; }
.chips::-webkit-scrollbar { display:none; }
.chip { white-space:nowrap; font-size:13px; font-weight:500; padding:7px 13px; border-radius:20px; background:var(--surface); border:1px solid var(--line); color:var(--ink-soft); }
.chip.on { background:var(--ink); color:#fff; border-color:var(--ink); }

/* ---- Empty ---- */
.empty-hero { text-align:center; padding:48px 20px; display:flex; flex-direction:column; align-items:center; gap:12px; }
.empty-mark { width:64px; height:64px; border-radius:18px; display:grid; place-items:center; margin-bottom:6px;
  background:linear-gradient(135deg,var(--brand),var(--accent)); color:#fff; font-family:var(--font-head); font-weight:700; font-size:24px; }
.empty-hero h2 { font-family:var(--font-head); font-size:22px; margin:0; }
.empty-hero p { color:var(--ink-soft); max-width:380px; margin:0; font-size:14.5px; }
.empty-block { padding:22px 16px; text-align:center; }
.empty-title { color:var(--ink-soft); font-size:14px; margin:0; }

/* ---- Tabbar (mobile) ---- */
.tabbar { position:fixed; bottom:0; left:0; right:0; z-index:20; display:flex; background:var(--surface);
  border-top:1px solid var(--line); padding:6px 4px calc(6px + env(safe-area-inset-bottom)); }
@media (min-width:900px){ .tabbar { display:none; } }
.tab { flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:6px 2px; color:var(--ink-soft); font-size:10.5px; font-weight:500; border-radius:10px; }
.tab.active { color:var(--brand); }

/* ---- Modal ---- */
.overlay { position:fixed; inset:0; z-index:50; background:rgba(17,22,33,.45); display:flex; align-items:flex-end; justify-content:center; backdrop-filter:blur(2px); }
@media (min-width:640px){ .overlay { align-items:center; padding:20px; } }
.modal { background:var(--surface); width:100%; max-width:480px; max-height:92vh; overflow-y:auto; border-radius:18px 18px 0 0; }
@media (min-width:640px){ .modal { border-radius:16px; } }
.modal-head { position:sticky; top:0; background:var(--surface); display:flex; align-items:center; justify-content:space-between; padding:16px 16px 12px; border-bottom:1px solid var(--line); }
.modal-head h3 { font-family:var(--font-head); font-size:18px; margin:0; }
.modal-body { padding:16px; display:flex; flex-direction:column; gap:14px; }
.modal-foot { display:flex; align-items:center; justify-content:flex-end; gap:10px; margin-top:4px; }
.field { display:flex; flex-direction:column; gap:6px; }
.field-label { font-size:13px; font-weight:600; color:var(--ink-soft); }
.input { width:100%; padding:11px 13px; border-radius:11px; border:1px solid var(--line); background:var(--surface2); color:var(--ink); outline:none; transition:.12s; }
.input:focus { border-color:var(--brand2); background:var(--surface); box-shadow:0 0 0 3px rgba(79,70,229,.12); }
textarea.input { resize:vertical; line-height:1.45; }
.two-col { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.seg-toggle { display:flex; gap:6px; }
.seg-toggle button { flex:1; padding:10px; border-radius:10px; border:1px solid var(--line); background:var(--surface2); font-weight:600; font-size:13.5px; color:var(--ink-soft); }
.seg-toggle button.on { background:var(--brand); color:#fff; border-color:var(--brand); }

/* ---- Login ---- */
.auth-wrap { min-height:100vh; display:grid; place-items:center; padding:24px; background:radial-gradient(circle at 30% 20%, #E8ECFF, var(--bg)); }
.auth-card { width:100%; max-width:400px; background:var(--surface); border:1px solid var(--line); border-radius:20px; box-shadow:var(--shadow); padding:28px; }
.auth-brand { display:flex; flex-direction:column; align-items:center; gap:10px; margin-bottom:22px; }
.auth-logo { width:210px; max-width:75%; height:auto; }
.brand-logo { width:150px; max-width:100%; height:auto; }
.auth-title { font-family:var(--font-head); font-size:22px; font-weight:700; margin:0; }
.auth-sub { color:var(--ink-soft); font-size:13.5px; text-align:center; margin:2px 0 0; }
.auth-form { display:flex; flex-direction:column; gap:13px; }
.auth-switch { text-align:center; font-size:13.5px; color:var(--ink-soft); margin-top:16px; }
.auth-error { background:#FEF2F2; border:1px solid #FECACA; color:#991B1B; padding:10px 12px; border-radius:10px; font-size:13px; }
.auth-note { background:#EEF2FF; border:1px solid #C7D2FE; color:#3730A3; padding:12px; border-radius:11px; font-size:13px; text-align:center; }

/* ---- Usuarios (admin) ---- */
.user-card { border-top:1px solid var(--line); padding:14px 15px; }
.user-head { display:flex; align-items:center; gap:10px; }
.user-name { font-weight:600; font-size:15px; }
.user-mail { font-size:12.5px; color:var(--ink-soft); }
.role-pill { font-size:11px; font-weight:700; padding:2px 9px; border-radius:20px; text-transform:uppercase; letter-spacing:.3px; }
.role-pill.admin { background:#EEF2FF; color:#3730A3; }
.role-pill.empleado { background:var(--surface2); color:var(--ink-soft); }
.perm-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px; }
.perm-toggle { display:flex; align-items:center; justify-content:space-between; gap:8px; background:var(--surface2); border:1px solid var(--line); border-radius:10px; padding:9px 11px; font-size:13px; font-weight:500; }
.switch { position:relative; width:40px; height:23px; flex-shrink:0; }
.switch input { opacity:0; width:0; height:0; }
.slider { position:absolute; inset:0; background:#CBD3DF; border-radius:20px; transition:.2s; }
.slider::before { content:""; position:absolute; height:17px; width:17px; left:3px; top:3px; background:#fff; border-radius:50%; transition:.2s; }
.switch input:checked + .slider { background:var(--brand); }
.switch input:checked + .slider::before { transform:translateX(17px); }
.user-actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:12px; align-items:center; }
.pending-tag { background:#FFF7ED; color:#EA580C; font-size:11px; font-weight:700; padding:2px 9px; border-radius:20px; text-transform:uppercase; }

/* ---- Importar ---- */
.map-row { display:grid; grid-template-columns:1fr 1fr; gap:10px; align-items:center; padding:8px 0; border-bottom:1px solid var(--line); }
.map-row .k { font-size:13.5px; font-weight:500; color:var(--ink); }
.preview-table { width:100%; border-collapse:collapse; font-size:12.5px; margin-top:8px; }
.preview-table th, .preview-table td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:120px; }
.preview-table th { color:var(--ink-soft); font-weight:600; }
.drop { border:2px dashed var(--line); border-radius:14px; padding:28px; text-align:center; color:var(--ink-soft); background:var(--surface2); cursor:pointer; }
.drop:hover { border-color:var(--brand2); color:var(--brand2); }

/* ---- Toast ---- */
.toast { position:fixed; bottom:90px; left:50%; transform:translateX(-50%); z-index:60; background:var(--ink); color:#fff;
  padding:11px 18px; border-radius:12px; font-size:13.5px; font-weight:500; box-shadow:0 8px 24px rgba(0,0,0,.2); }
@media (min-width:900px){ .toast { bottom:24px; } }
.toast.err { background:#DC2626; }

.select, select.input { width:100%; padding:11px 13px; border-radius:11px; border:1px solid var(--line); background:var(--surface2); color:var(--ink); }

/* Accesos de administración (solo en mobile; en desktop están en el menú lateral) */
.admin-quick { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.admin-quick .btn-ghost { justify-content:center; }
@media (min-width:900px){ .admin-quick { display:none; } }

@media (prefers-reduced-motion:reduce){ * { animation:none !important; transition:none !important; } }
