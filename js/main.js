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

// При возврате из кэша браузера сверяем страницу с сохранённым выбором.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    cart = loadCart();
    updateCartCount();
    renderCart();
    if (document.querySelector(".product-grid")) {
      favorites.clear();
      for (const id of readList("line4-favorites")) {
        if (findProduct(id)) favorites.add(id);
      }
      updateCatalog();
    }
  }
});
