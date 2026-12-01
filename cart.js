// Shared cart logic. Loaded on every page.

const PLACEHOLDER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>" +
  "<rect width='100%' height='100%' fill='%23eeeeee'/>" +
  "<text x='50%' y='50%' text-anchor='middle' fill='%23999999' font-size='24'>No photo</text></svg>";

function peso(n) {
  return "₱" + Number(n).toLocaleString("en-PH", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function getCart() {
  try { return JSON.parse(localStorage.getItem("cart") || "[]"); }
  catch (e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCount();
}

function addToCart(id) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) { item.qty++; } else { cart.push({ id: id, qty: 1 }); }
  saveCart(cart);
  showToast("Added to cart");
}

function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  if (typeof renderCart === "function") renderCart();
}

function removeItem(id) {
  saveCart(getCart().filter(i => i.id !== id));
  if (typeof renderCart === "function") renderCart();
}

function cartLines() {
  // Combine cart ids with product details
  return getCart()
    .map(i => {
      const p = products.find(p => p.id === i.id);
      return p ? { ...p, qty: i.qty, lineTotal: p.price * i.qty } : null;
    })
    .filter(Boolean);
}

function cartSubtotal() {
  return cartLines().reduce((sum, l) => sum + l.lineTotal, 0);
}

function updateCount() {
  const el = document.getElementById("count");
  if (el) el.textContent = getCart().reduce((n, i) => n + i.qty, 0);
}

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 1500);
}

function applyBranding() {
  document.querySelectorAll(".shop-name").forEach(el => (el.textContent = SHOP.name));
  document.querySelectorAll(".shop-tagline").forEach(el => (el.textContent = SHOP.tagline));
  document.querySelectorAll(".shop-phone").forEach(el => (el.textContent = SHOP.contactPhone));
  document.querySelectorAll(".shop-messenger").forEach(el => (el.href = SHOP.messengerLink));
}

document.addEventListener("DOMContentLoaded", () => {
  applyBranding();
  updateCount();
});
