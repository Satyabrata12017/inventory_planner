frappe.pages["inventory-planner"].on_page_load = function (wrapper) {
  const page = frappe.ui.make_app_page({
    parent: wrapper,
    title: "Inventory Planner",
    single_column: true,
  });

  $(wrapper).find(".layout-main-section").html(`
    <div class="inventory-planner-wrap">
      <div class="ip-top">
        <div class="ip-title">
          <h2>Inventory Planner</h2>
          <div class="ip-sub">Plan purchase quantities using reorder levels + pending sales orders (staging)</div>
        </div>
        <div class="ip-actions">
          <button class="btn btn-default btn-sm ip-btn" disabled>Select only “Order Now”</button>
          <button class="btn btn-primary btn-sm ip-btn" disabled>Create Purchase Order (Selected)</button>
        </div>
      </div>

      <div class="ip-cards">
        <div class="ip-card">
          <div class="ip-card-label">Order Now</div>
          <div class="ip-card-value">0</div>
        </div>
        <div class="ip-card">
          <div class="ip-card-label">Order Soon</div>
          <div class="ip-card-value">0</div>
        </div>
        <div class="ip-card">
          <div class="ip-card-label">Stock OK</div>
          <div class="ip-card-value">0</div>
        </div>
        <div class="ip-card">
          <div class="ip-card-label">Total Suggested Qty</div>
          <div class="ip-card-value">0</div>
        </div>
      </div>

      <div class="ip-panel">
        <div class="ip-panel-title">Items</div>
        <div class="ip-empty">
          UI is ready. Next step: load data (reorder levels + stock + SO + PO).
        </div>
      </div>
    </div>
  `);

  // Minimal modern CSS (scoped)
  const css = `
    .inventory-planner-wrap { padding: 8px 2px 18px; }
    .ip-top { display:flex; gap:12px; align-items:flex-start; justify-content:space-between; margin-bottom:14px; }
    .ip-title h2 { margin:0; font-size:20px; font-weight:700; }
    .ip-sub { margin-top:4px; color: var(--text-muted); font-size:12px; }
    .ip-actions { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .ip-cards { display:grid; grid-template-columns: repeat(4, minmax(160px, 1fr)); gap:10px; margin-bottom:14px; }
    .ip-card { border: 1px solid var(--border-color); border-radius: 12px; padding: 12px; background: var(--card-bg); box-shadow: 0 1px 0 rgba(0,0,0,0.02); }
    .ip-card-label { font-size:12px; color: var(--text-muted); }
    .ip-card-value { margin-top:6px; font-size:22px; font-weight:800; }
    .ip-panel { border:1px solid var(--border-color); border-radius: 12px; background: var(--card-bg); padding: 12px; }
    .ip-panel-title { font-weight:700; margin-bottom:8px; }
    .ip-empty { color: var(--text-muted); font-size: 13px; padding: 10px 0; }
    @media (max-width: 900px) { .ip-cards { grid-template-columns: repeat(2, minmax(160px, 1fr)); } }
  `;
  frappe.dom.set_style(css);
};
