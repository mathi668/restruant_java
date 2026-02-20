const API = "http://localhost:8080/api";
const IMG_BASE = "http://localhost:8080"; // for image URLs like /uploads/...

async function loadMenu() {
  const box = document.getElementById("menu");
  if (!box) return;

  const res = await fetch(`${API}/menu`);
  const items = await res.json();

  box.innerHTML = items.map(i => `
    <div class="item">
      <img src="${i.imageUrl ? IMG_BASE + i.imageUrl : ''}" onerror="this.style.display='none'"/>
      <div class="p">
        <b>${i.name}</b>
        <div class="meta">${i.category} • ₹${i.price}</div>
        <div class="meta">${i.description || ""}</div>

        ${location.pathname.includes("admin.html") ? `
          <div class="row">
            <span>#${i.id}</span>
            <button class="danger" onclick="delItem(${i.id})">Delete</button>
          </div>
        ` : `
          <div class="row">
            <span></span>
            <button onclick='addToCart(${JSON.stringify({id:i.id,name:i.name,price:i.price})})'>Add 🛒</button>
          </div>
        `}
      </div>
    </div>
  `).join("");

}

async function uploadImage(file) {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch(`${API}/upload`, { method: "POST", body: fd });
  if (!res.ok) throw new Error(await res.text());
  return await res.json(); // { url: "/uploads/....jpg" }
}

async function addItem() {
  const msg = document.getElementById("msg");
  try {
    const name = document.getElementById("name").value.trim();
    const category = document.getElementById("category").value.trim();
    const price = Number(document.getElementById("price").value || 0);
    const description = document.getElementById("description").value.trim();
    const imgFile = document.getElementById("image").files[0];

    if (!name || !category || !price) {
      msg.textContent = "Fill name, category, price.";
      return;
    }

    let imageUrl = "";
    if (imgFile) {
      const up = await uploadImage(imgFile);
      imageUrl = up.url;
    }

    const body = { name, category, price, description, imageUrl, available: true };

    const res = await fetch(`${API}/menu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(await res.text());

    msg.textContent = "Saved ✅";
    document.getElementById("name").value = "";
    document.getElementById("category").value = "";
    document.getElementById("price").value = "";
    document.getElementById("description").value = "";
    document.getElementById("image").value = "";

    loadMenu();
  } catch (e) {
    msg.textContent = "Error: " + e.message;
  }
}

async function delItem(id) {
  if (!confirm("Delete this item?")) return;
  await fetch(`${API}/menu/${id}`, { method: "DELETE" });
  loadMenu();
}

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function setCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function addToCart(item) {
  const cart = getCart();
  const found = cart.find(x => x.id === item.id);
  if (found) found.qty += 1;
  else cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  setCart(cart);
  alert("Added to cart ✅");
}


loadMenu();
