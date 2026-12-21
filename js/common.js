"use strict";

// В хранилище попадают только числовые ID и количество.
// Названия и цены всегда берём из каталога.
function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch {
    notify("Браузер запретил сохранение. Выбор доступен только на этой странице.");
    return false;
  }
}

let noticeTimer;

function notify(message) {
  const notice = document.querySelector("#notice");
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.textContent = "";
  }, 3000);
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.classList.add(className);
  if (text !== undefined) node.textContent = text;
  return node;
}
