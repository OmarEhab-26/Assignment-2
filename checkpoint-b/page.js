import { items } from "./items.js";

// Replaces the list with one <li> per item
export function renderItems(list) {
  const elements = list.map((item) => {
    const li = document.createElement("li");
    li.classList.add("product");
    li.textContent = `${item.name} (${item.category})`;
    return li;
  });
  document.querySelector("#list").replaceChildren(...elements);
}

// Keeps the items that cost more than 100
export function matching() {
  return items.filter((item) => item.price > 100);
}

// Shows everything, then filters when the button is clicked
export function start() {
  renderItems(items);
  document
    .querySelector("#filter-button")
    .addEventListener("click", () => renderItems(matching()));
}

