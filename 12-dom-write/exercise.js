// Finds the card whose h3 matches the name
function findCard(name) {
  return Array.from(document.querySelectorAll("#list .card")).find(
    (card) => card.querySelector("h3").textContent === name
  );
}

// Builds a card, then adds it to the list
export function addProduct(name, price) {
  const card = document.createElement("li");
  card.classList.add("card");

  const heading = document.createElement("h3");
  heading.textContent = name;

  const priceText = document.createElement("p");
  priceText.classList.add("price");
  priceText.textContent = `${price} EGP`;

  card.append(heading, priceText);
  document.querySelector("#list").append(card);
}

// ?. does nothing if no card was found
export function removeProduct(name) {
  findCard(name)?.remove();
}

export function markSoldOut(name) {
  findCard(name)?.classList.add("sold-out");
}

// Removes every card, but keeps the list itself
export function clearProducts() {
  document.querySelectorAll("#list .card").forEach((card) => card.remove());
}

// Runs the matching function on each click
export function wireButtons() {
  document
    .querySelector("#add")
    .addEventListener("click", () => addProduct("Notebook", 45));
  document.querySelector("#reset").addEventListener("click", clearProducts);
}