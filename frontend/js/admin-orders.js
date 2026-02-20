const API = "http://localhost:8080/api";
let ALL_ORDERS = [];

// Load all orders
async function reloadOrders() {
  const res = await fetch(`${API}/orders/admin`);
  ALL_ORDERS = await res.json();
  applyFilter();
}

// Clear filter + search
function clearSearch() {
  document.getElementById("statusFilter").value = "ALL";
  document.getElementById("searchBox").value = "";
  applyFilter();
}

// Apply filters + update count + render
function applyFilter() {
  const status = document.getElementById("statusFilter").value;
  const q = (document.getElementById("searchBox").value || "").trim().toLowerCase();

  let filtered = ALL_ORDERS;

  // Filter by status
  if (status !== "ALL") {
    filtered = filtered.filter(o => o.status === status);
  }

  // Search by id / name / phone
  if (q) {
    filtered = filtered.filter(o => {
      const idStr = String(o.id || "").toLowerCase();
      const nameStr = String(o.customerName || "").toLowerCase();
      const phoneStr = String(o.phone || "").toLowerCase();
      return idStr.includes(q) || nameStr.includes(q) || phoneStr.includes(q);
    });
  }

  // Count label
  document.getElementById("count").textContent =
    `Showing ${filtered.length} / ${ALL_ORDERS.length} orders`;

  // Render
  const box = document.getElementById("adminOrders");
  if (!filtered.length) {
    box.innerHTML = `<div class="card">No orders found.</div>`;
    return;
  }

  box.innerHTML = filtered.map(o => `
    <div class="card">
      <b>Order #${o.id}</b>
      <div class="small">Status: ${o.status}</div>
      <div class="small">Total: ₹${o.total}</div>
      <div class="small">${o.customerName} • ${o.phone}</div>
      <div class="small">${o.address}</div>

      <div style="margin-top:10px;">
        <label class="small">Change Status:</label>
        <select onchange="setStatus(${o.id}, this.value)">
          ${["PLACED","PREPARING","DELIVERED","CANCELLED"].map(s => `
            <option value="${s}" ${s === o.status ? "selected" : ""}>${s}</option>
          `).join("")}
        </select>
      </div>

      <hr/>
      ${(o.items || []).map(it => `
        <div class="small">
          ${(it.menuItem && it.menuItem.name) ? it.menuItem.name : "Item"}
          • ₹${it.price} × ${it.qty}
        </div>
      `).join("")}
    </div>
  `).join("");
}

// Update status
async function setStatus(id, status) {
  await fetch(`${API}/orders/admin/${id}/status?status=${status}`, { method: "PUT" });

  // Update cache and re-apply filter/search
  const o = ALL_ORDERS.find(x => x.id === id);
  if (o) o.status = status;

  applyFilter();
}

// Initial
reloadOrders();