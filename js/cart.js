"use strict";

function loadCart() {
  const saved = readList("line4-cart");
  const valid = [];
  for (const product of products) {
    const row = saved.find((item) => item?.id === product.id);
    if (row && Number.isInteger(row.quantity) && row.quantity >= 1 && row.quantity <= 99) {
      valid.push({ id: product.id, quantity: row.quantity });
    }
  }
  return valid;
}

let cart = loadCart();

function totals(items = cart) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
  const discount = subtotal >= 30000 ? Math.round(subtotal * 0.1) : 0;
  return { count, subtotal, discount, total: subtotal - discount };
}

function updateCartCount() {
  document.querySelector("#cart-count").textContent = totals().count;
}

function addToCart(id) {
  const item = cart.find((row) => row.id === id);
  if (item?.quantity === 99) {
    notify("Можно добавить до 99 единиц одной модели.");
    return;
  }
  if (item) item.quantity++;
  else cart.push({ id, quantity: 1 });
  updateCartCount();
  if (saveList("line4-cart", cart)) notify(findProduct(id).title + " в корзине");
}

function cartButton(action, text, label, product) {
  const button = element("button", "plain", text);
  button.type = "button";
  button.dataset.action = action;
  button.dataset.id = product.id;
  button.setAttribute("aria-label", label + ", " + product.title);
  return button;
}

function renderCart() {
  const container = document.querySelector("#cart-items");
  if (!container) return;
  container.replaceChildren();
  document.querySelector("#checkout").hidden = !cart.length;
  if (!cart.length) {
    const link = element("a", "button", "В каталог");
    link.href = "catalog.html";
    container.append(element("h2", "", "Корзина пуста"), link);
  }
  for (const item of cart) {
    const product = findProduct(item.id);
    const row = element("article", "cart-row");
    const image = element("img");
    image.src = "images/" + product.image + "-420.webp";
    image.alt = "";
    const info = element("div");
    const title = element("h2");
    const link = element("a", "", product.title);
    link.href = "product.html?id=" + item.id;
    title.append(link);
    const controls = element("div", "quantity");
    const minus = cartButton("minus", "−", "Уменьшить количество", product);
    const plus = cartButton("plus", "+", "Увеличить количество", product);
    minus.disabled = item.quantity === 1;
    plus.disabled = item.quantity === 99;
    controls.append(
      minus,
      element("span", "", item.quantity),
      plus,
      cartButton("remove", "Удалить", "Удалить", product),
    );
    info.append(
      title,
      element("small", "", availability(product) + " · " + money(product.price) + " за шт."),
      controls,
    );
    row.append(image, info, element("strong", "", money(product.price * item.quantity)));
    container.append(row);
  }
  const bill = totals();
  document.querySelector("#units").textContent = "Предметов: " + bill.count;
  document.querySelector("#subtotal").textContent = "Сумма: " + money(bill.subtotal);
  document.querySelector("#discount").textContent = "Скидка: " + money(bill.discount);
  document.querySelector("#total").textContent = "Итого: " + money(bill.total);
}

// Один обработчик остаётся на родителе после перерисовки строк.
document.querySelector("#cart-items")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = cart.find((row) => row.id === Number(button.dataset.id));
  const action = button.dataset.action;
  if (action === "remove") cart = cart.filter((row) => row !== item);
  if (action === "plus") item.quantity++;
  if (action === "minus") item.quantity--;
  saveList("line4-cart", cart);
  updateCartCount();
  renderCart();
  const next = document.querySelector(
    '#cart-items button[data-id="' + item.id + '"][data-action="' + action + '"]:enabled',
  );
  (next || document.querySelector("#cart-items a")).focus({ preventScroll: true });
});

renderCart();
