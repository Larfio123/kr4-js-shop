"use strict";

// Мобильное меню. Без JavaScript ссылки остаются видимыми.
const menuButton = document.querySelector(".menu-toggle");
const menu = document.getElementById("navigation");
menuButton.hidden = false;

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.querySelector("span").textContent = open ? "×" : "☰";
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target) && !menu.contains(event.target)) {
    setMenuOpen(false);
  }
});

window.matchMedia("(min-width: 768px)").addEventListener("change", () => setMenuOpen(false));

updateCartCount();

// Обновляем сохранённый выбор после возврата назад или изменений в соседней вкладке.
function syncShop() {
  cart = loadCart();
  updateCartCount();
  renderCart();
  if (document.querySelector("#customer-topic")) {
    syncCartOption();
    showSummary();
  }
  if (document.querySelector(".product-grid")) {
    favorites.clear();
    const ids = readList("line4-favorites");
    for (const item of products) {
      if (ids.includes(item.id)) favorites.add(item.id);
    }
    updateCatalog();
  }
}

window.addEventListener("pageshow", (event) => {
  if (event.persisted) syncShop();
});
window.addEventListener("storage", (event) => {
  if (!event.key || event.key.startsWith("line4-")) syncShop();
});
