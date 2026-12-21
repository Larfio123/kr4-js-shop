"use strict";

// Цена в рублях. ID остаётся тем же при сортировке и фильтрации.
const products = [
  {
    id: 1,
    title: "Лампа Luma",
    category: "Свет",
    price: 12900,
    isAvailable: true,
    image: "luma-lamp",
    material: "Сталь, алюминий",
    size: "Высота 48 см",
    description: "Поворотный плафон для рабочего стола и вечернего чтения.",
  },
  {
    id: 2,
    title: "Кресло Sora",
    category: "Мебель",
    price: 38400,
    isAvailable: false,
    image: "sora-chair",
    material: "Бук, велюр",
    size: "76 × 80 × 84 см",
    description: "Глубокая посадка и мягкая стёганая спинка в изумрудном велюре.",
  },
  {
    id: 3,
    title: "Кружка Mori",
    category: "Декор",
    price: 2100,
    isAvailable: true,
    image: "mori-mug",
    material: "Керамика",
    size: "350 мл",
    description: "Глазурованная керамика с широкой ручкой и контрастным ободком.",
  },
  {
    id: 4,
    title: "Вазы Kira",
    category: "Декор",
    price: 6700,
    isAvailable: true,
    image: "vases",
    material: "Матовая керамика",
    size: "Высота от 12 до 28 см",
    description: "Набор фактурных ваз для сухоцветов в оттенках песка и глины.",
  },
  {
    id: 5,
    title: "Лампа Luma Graphite",
    category: "Свет",
    price: 13400,
    isAvailable: false,
    image: "luma-graphite",
    material: "Сталь, стекло",
    size: "Высота 48 см",
    description: "Открытая колба и тонкая стойка для прикроватной тумбы.",
  },
  {
    id: 6,
    title: "Скамья Alto",
    category: "Мебель",
    price: 18500,
    isAvailable: true,
    image: "bench",
    material: "Массив дуба",
    size: "110 × 35 × 44 см",
    description: "Узкая деревянная скамья с реечным сиденьем для прихожей.",
  },
  {
    id: 7,
    title: "Органайзер Nook",
    category: "Декор",
    price: 3600,
    isAvailable: true,
    image: "nook-organizer",
    material: "Бамбук",
    size: "Высота 12 см",
    description: "Подставка для карандашей и кистей из натурального бамбука.",
  },
  {
    id: 8,
    title: "Кресло Sora Sand",
    category: "Мебель",
    price: 39100,
    isAvailable: false,
    image: "sora-sand",
    material: "Бук, рогожка",
    size: "74 × 78 × 81 см",
    description: "Светлая обивка и округлые подлокотники для уголка отдыха.",
  },
];

function findProduct(id) {
  return products.find((product) => String(product.id) === String(id));
}

function money(price) {
  return price.toLocaleString("ru-RU") + " ₽";
}

function availability(product) {
  return product.isAvailable ? "В наличии" : "Под заказ";
}
