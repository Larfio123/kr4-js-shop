"use strict";

const filters = document.querySelector("#filters");
const savedIds = readList("line4-favorites");
const favorites = new Set(products.filter((p) => savedIds.includes(p.id)).map((p) => p.id));

function createCard(product) {
  const card = element("article", "product-card");
  card.dataset.id = product.id;
  const media = element("div", "product-card__media");
  const link = element("a");
  link.href = "product.html?id=" + product.id;
  const image = element("img", "product-card__image");
  const path = "images/" + product.image;
  image.srcset = path + "-420.webp 420w, " + path + "-840.webp 840w, " + path + "-1200.webp 1200w";
  image.sizes = "(min-width: 1208px) 376px, (min-width: 960px) 31vw, (min-width: 640px) 46vw, 92vw";
  image.src = path + ".jpg";
  image.alt = "Подробнее: " + product.title;
  image.loading = "lazy";
  link.append(image);
  const favorite = element("button", "heart");
  favorite.type = "button";
  favorite.dataset.action = "favorite";
  favorite.setAttribute("aria-label", "Избранное, " + product.title);
  updateHeart(favorite, product.id);
  media.append(link, element("span", "product-card__badge", availability(product)), favorite);

  const body = element("div", "product-card__body");
  const heading = element(filters ? "h2" : "h3", "product-card__title");
  const name = element("a", "", product.title);
  name.href = link.href;
  heading.append(name);
  const footer = element("div", "product-card__footer");
  const add = element("button", "button", "В корзину");
  add.classList.add("button--small");
  add.type = "button";
  add.dataset.action = "add";
  add.setAttribute("aria-label", "В корзину, " + product.title);
  footer.append(element("span", "product-card__price", money(product.price)), add);
  body.append(
    element("p", "product-card__category", product.category),
    heading,
    element("p", "product-card__description", product.description),
    footer,
  );
  card.append(media, body);
  return card;
}

function updateHeart(button, id) {
  const selected = favorites.has(id);
  button.setAttribute("aria-pressed", String(selected));
  button.textContent = selected ? "♥" : "♡";
}

const grid = document.querySelector(".product-grid");

function renderProducts(list) {
  grid.replaceChildren();
  for (const product of list) grid.append(createCard(product));
}

function updateCatalog() {
  if (!filters) {
    renderProducts(products.slice(0, 3));
    return;
  }
  const query = filters.querySelector("#search").value.trim().toLowerCase();
  const category = filters.querySelector("#category").value;
  const sort = filters.querySelector("#sort").value;
  const availableOnly = filters.querySelector("#available").checked;
  const favoritesOnly = filters.querySelector("#saved").checked;

  // filter возвращает новый массив. sort меняет только его.
  const list = products.filter(
    (product) =>
      product.title.toLowerCase().includes(query) &&
      (!category || product.category === category) &&
      (!availableOnly || product.isAvailable) &&
      (!favoritesOnly || favorites.has(product.id)),
  );
  if (sort === "asc") list.sort((a, b) => a.price - b.price);
  if (sort === "desc") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  renderProducts(list);
  document.querySelector("#saved-count").textContent = favorites.size;
  document.querySelector("#found").textContent = "Найдено: " + list.length + " из " + products.length;
  document.querySelector("#empty").hidden = list.length > 0;
  document.querySelector("#empty-tip").textContent =
    favoritesOnly && !favorites.size
      ? "Чтобы сохранить предмет, нажмите на сердце в его карточке."
      : "Измените запрос или сбросьте фильтры.";
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.closest("article").dataset.id);
  if (button.dataset.action === "add") {
    addToCart(id);
    return;
  }
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  saveList("line4-favorites", [...favorites]);
  updateHeart(button, id);
  if (filters) {
    document.querySelector("#saved-count").textContent = favorites.size;
    if (document.querySelector("#saved").checked) {
      updateCatalog();
      (grid.querySelector(".heart") || document.querySelector("#saved")).focus();
    }
  }
});

if (filters) {
  const category = filters.querySelector("#category");
  for (const value of new Set(products.map((p) => p.category))) category.add(new Option(value, value));
  filters.querySelector("#search").addEventListener("input", updateCatalog);
  filters.addEventListener("change", updateCatalog);
  filters.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#found").focus();
  });
  filters.addEventListener("reset", () => {
    requestAnimationFrame(updateCatalog);
    filters.querySelector("#search").focus();
  });
}

updateCatalog();
