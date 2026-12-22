// Reads the text of the main heading
export function pageHeading() {
  return document.querySelector("h1").textContent;
}

// Counts the cards
export function productCount() {
  return document.querySelectorAll(".card").length;
}

// Turns the h3 elements into an array of names
export function productNames() {
  return Array.from(document.querySelectorAll(".card h3")).map(
    (heading) => heading.textContent
  );
}

// Finds the card with that name, then reads its price
export function priceOf(name) {
  const cards = Array.from(document.querySelectorAll(".card"));
  const card = cards.find(
    (item) => item.querySelector("h3").textContent === name
  );
  return card ? card.querySelector(".price").textContent : null;
}

// Selects only cards that also have the sold-out class
export function soldOutNames() {
  return Array.from(document.querySelectorAll(".card.sold-out h3")).map(
    (heading) => heading.textContent
  );
}