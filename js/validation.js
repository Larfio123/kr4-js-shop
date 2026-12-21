"use strict";

const form = document.querySelector("[data-demo-form]");
const topic = document.querySelector("#customer-topic");
const statusBox = document.querySelector("#form-status");
const fields = [...form.querySelectorAll("input, select, textarea")];

function showSummary() {
  const box = document.querySelector("#order-summary");
  box.replaceChildren();

  const selected = findProduct(topic.value);
  if (!selected && topic.value !== "cart") {
    box.textContent =
      topic.value === "other" ? "Помощь с подбором предмета" : "Выберите товар или консультацию.";
    return;
  }
  // Одна модель и вся корзина проходят одинаковый расчёт.
  const items = selected ? [{ id: selected.id, quantity: 1 }] : cart;
  for (const row of items) {
    const product = findProduct(row.id);
    box.append(element("p", "", product.title + " × " + row.quantity + " · " + availability(product)));
  }
  const bill = totals(items);
  if (bill.discount) {
    box.append(element("p", "", "Сумма: " + money(bill.subtotal)));
    box.append(element("p", "", "Скидка: " + money(bill.discount)));
  }
  box.append(element("strong", "", "Итого: " + money(bill.total)));
}

function syncCartOption() {
  const option = topic.querySelector('option[value="cart"]');
  if (cart.length && !option) topic.add(new Option("Все товары в корзине", "cart"), 1);
  if (!cart.length && option) {
    if (topic.value === "cart") topic.value = "";
    option.remove();
  }
}

if (topic) {
  syncCartOption();
  for (const product of products) topic.add(new Option(product.title, product.id));
  const item = new URLSearchParams(location.search).get("item");
  if (findProduct(item) || (item === "cart" && cart.length)) topic.value = item;
  topic.addEventListener("change", showSummary);
  showSummary();
}

function errorMessage(field) {
  const value = field.value.trim();
  if (field.type === "checkbox") return field.checked ? "" : "Подтвердите согласие.";
  if (field.required && !value) return "Заполните это поле.";
  if (field.name === "name" && !/^[\p{L}][\p{L} '-]*\p{L}$/u.test(value))
    return "Введите имя минимум из двух букв.";
  if (
    field.type === "email" &&
    (field.validity.typeMismatch || !validEmail(value))
  )
    return "Укажите почту в формате name@example.ru.";
  if (field.type === "tel" && !/^(\+7|8)\d{10}$/.test(value.replace(/[\s()-]/g, "")))
    return "Пример номера: +7 900 123-45-67.";
  if (field.tagName === "TEXTAREA" && value.length > 500) return "Допустимо до 500 символов.";
  return "";
}

function validateField(field) {
  const error = errorMessage(field);
  document.getElementById(field.id + "-error").textContent = error;
  field.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

// Собственные сообщения вместо системных подсказок браузера.
form.noValidate = true;
for (const field of fields) {
  const message = element("span", "field-error");
  message.id = field.id + "-error";
  field.closest(".form-field").append(message);
  const hint = field.getAttribute("aria-describedby") || "";
  field.setAttribute("aria-describedby", (hint + " " + message.id).trim());
  field.addEventListener("input", () => {
    statusBox.textContent = "";
    if (field.hasAttribute("aria-invalid")) validateField(field);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validateField(field));
  statusBox.hidden = false;
  if (invalid.length) {
    statusBox.textContent = "Проверьте поля: " + invalid.length + ".";
    invalid[0].focus();
    return;
  }
  const action = form.querySelector("button[type=submit]");
  const label = action.textContent;
  const fromCart = topic?.value === "cart";
  action.disabled = true;
  action.textContent = "Подготовка...";
  form.querySelector(".form-grid").inert = true;
  setTimeout(() => {
    form.reset();
    for (const field of fields) field.removeAttribute("aria-invalid");
    form.querySelector(".form-grid").inert = false;
    action.disabled = false;
    action.textContent = label;
    if (topic) showSummary();
    statusBox.textContent =
      (topic ? "Заявка подготовлена." : "Сообщение подготовлено.") +
      " Это демонстрация, данные не отправлены." +
      (fromCart ? " Корзина сохранена." : "");
    statusBox.tabIndex = -1;
    statusBox.focus();
  }, 600);
});

function validEmail(value) {
  const parts = value.split("@");
  if (parts.length !== 2 || value.includes("..")) return false;
  const [user, domain] = parts;
  if (!user || user.startsWith(".") || user.endsWith(".") || /\s/.test(user)) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && labels.at(-1).length >= 2 &&
    labels.every((label) => /^[\p{L}\d-]+$/u.test(label) && !label.startsWith("-") && !label.endsWith("-"));
}
