"use strict";

const productId = new URLSearchParams(location.search).get("id");
const product = productId === null ? products[0] : findProduct(productId);

if (product) {
  showProduct(product);
} else {
  document.title = "Товар не найден - ЛИНИЯ";
  document.querySelector("#crumb").textContent = "Товар не найден";
  const title = document.createElement("h1");
  title.textContent = "Товар не найден";
  const link = document.createElement("a");
  link.href = "catalog.html";
  link.className = "button";
  link.textContent = "Вернуться в каталог";
  document.querySelector("#product-details").replaceChildren(title, link);
}

function showProduct(product) {
  document.title = product.title + " - ЛИНИЯ";
  document.querySelector("#crumb").textContent = product.title;
  document.querySelector("#product-title").textContent = product.title;
  document.querySelector("#detail-category").textContent = product.category;
  document.querySelector("#description").textContent = product.description;
  document.querySelector("#price").textContent = money(product.price) + " · " + availability(product);
  const bill = totals([{ id: product.id, quantity: 1 }]);
  if (bill.discount) {
    document.querySelector("#price").append(element("small", "", "Со скидкой 10%: " + money(bill.total)));
  }
  document.querySelector("#material").textContent = product.material;
  document.querySelector("#size").textContent = product.size;
  document.querySelector("#direct").href = "order.html?item=" + product.id;
  document.querySelector("#add").addEventListener("click", () => addToCart(product.id));
  document.querySelector("#comparison").hidden = product.category !== "Свет";

  const image = document.querySelector("#detail-image");
  const path = "images/" + product.image;
  image.srcset = path + "-420.webp 420w, " + path + "-840.webp 840w, " + path + "-1200.webp 1200w";
  image.sizes = "(min-width:1208px) 605px, (min-width:900px) 50vw, 94vw";
  image.src = path + ".jpg";
  image.alt = product.title;
}
