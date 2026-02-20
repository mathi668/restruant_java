const API = "http://localhost:8080/api";

function getSavedOrderIds() {
  try {
    return JSON.parse(localStorage.getItem("orderIds") || "[]");
  } catch {
    return [];
  }
}

function showMessage(html) {
  const box = document.getElementById("orders");
  box.innerHTML = `<div class="card">${html}</div>`;
}

async function loadOrders() {
  const box = document.getElementById("orders");
  if (!box) return;

  const ids = getSavedOrderIds();

  if (!ids.length) {
    showMessage(`
      <b>No orders found.</b><br/>
      Place an order from <a href="cart.html">Cart</a>, then come back here.
    `);
    return;
  }

  // Load each order (latest first)
  const results = [];
  for (const id of ids) {
    try {
      const r = await fetch(`${API}/orders/${id}`);
      if (r.ok) {
        results.push(await r.json());
      }
    } catch (e) {
      showMessage(`Backend not reachable. Start Spring Boot on <b>localhost:8080</b>.`);
      return;
    }
  }

  if (!results.length) {
    showMessage(`
      <b>Orders not loaded.</b><br/>
      Possible reasons:<br/>
      - Order IDs saved but backend DB reset<br/>
      - Wrong API URL in orders.js<br/>
    `);
    return;
  }

  box.innerHTML = results.map(o => `
    <div class="card">
      <b>Order #${o.id}</b>
      <div class="small">Status: <b>${o.status}</b></div>
      <div class="small">Total: ₹${o.total}</div>
      <div class="small">Customer: ${o.customerName} (${o.phone})</div>
      <div class="small">Address: ${o.address}</div>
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

loadOrders();