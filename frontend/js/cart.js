const API = "http://localhost:8080/api";

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function setCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();
  const box = document.getElementById("cartBox");
  const totalEl = document.getElementById("total");

  if (!cart.length) {
    box.innerHTML = "<p>Your cart is empty.</p>";
    totalEl.textContent = "0";
    return;
  }

  let total = 0;
  box.innerHTML = cart.map((c, idx) => {
    total += c.price * c.qty;
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;">
        <div>
          <b>${c.name}</b><br/>
          <span class="small">₹${c.price} × ${c.qty}</span>
        </div>
        <div>
          <button onclick="decQty(${idx})">-</button>
          <button onclick="incQty(${idx})">+</button>
          <button class="danger" onclick="removeItem(${idx})">X</button>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = total.toFixed(0);
}

function incQty(idx) {
  const cart = getCart();
  cart[idx].qty += 1;
  setCart(cart);
  renderCart();
}
function decQty(idx) {
  const cart = getCart();
  cart[idx].qty -= 1;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  setCart(cart);
  renderCart();
}
function removeItem(idx) {
  const cart = getCart();
  cart.splice(idx, 1);
  setCart(cart);
  renderCart();
}
function clearCart() {
  localStorage.removeItem("cart");
  renderCart();
}

async function placeOrder() {
  const msg = document.getElementById("msg");
  msg.textContent = "";

  const customerName = document.getElementById("cname").value.trim();
  const phone = document.getElementById("cphone").value.trim();
  const address = document.getElementById("caddr").value.trim();
  const cart = getCart();

  if (!customerName || !phone || !address) {
    msg.textContent = "Fill name, phone, address.";
    return;
  }
  if (!cart.length) {
    msg.textContent = "Cart is empty.";
    return;
  }

  const body = {
    customerName, phone, address,
    items: cart.map(c => ({ menuItemId: c.id, qty: c.qty }))
  };

  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    msg.textContent = "Error: " + (data || "Failed");
    return;
  }

  // Save recent order id list (simple)
  const ids = JSON.parse(localStorage.getItem("orderIds") || "[]");
  ids.unshift(data.id);
  localStorage.setItem("orderIds", JSON.stringify(ids.slice(0, 20)));

  localStorage.removeItem("cart");
  msg.textContent = `Order placed ✅ Your Order ID: ${data.id}`;
  renderCart();
}

renderCart();
