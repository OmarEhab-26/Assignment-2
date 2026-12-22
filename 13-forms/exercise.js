// The items live here; the page just shows them
const items = [];

// Reads both boxes, trimming the name and converting the price
export function readForm() {
  return {
    name: document.querySelector("#name").value.trim(),
    price: Number(document.querySelector("#price").value),
  };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

// Empties the list, then draws one card per item
export function renderList(products) {
  const list = document.querySelector("#list");
  list.innerHTML = "";

  products.forEach(({ name, price }) => {
    const card = document.createElement("li");
    card.classList.add("card");

    const heading = document.createElement("h3");
    heading.textContent = name;

    const priceText = document.createElement("p");
    priceText.classList.add("price");
    priceText.textContent = `${price} EGP`;

    card.append(heading, priceText);
    list.append(card);
  });
}

// Checks the input on submit, then adds the item
export function wireForm() {
  document.querySelector("#product-form").addEventListener("submit", (event) => {
    event.preventDefault(); // stops the page reloading

    const error = document.querySelector("#error");
    const item = readForm();

    if (!item.name) {
      error.textContent = "Give the product a name.";
      return;
    }
    if (!(item.price > 0)) {
      error.textContent = "Give the product a price.";
      return;
    }

    error.textContent = "";
    items.push(item);
    renderList(items);
    clearForm();
  });
}