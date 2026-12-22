// map turns each product into its name
export function productNames(products) {
  return products.map((product) => product.name);
}

// filter keeps the products that pass the test
export function cheaperThan(products, maxPrice) {
  return products.filter((product) => product.price < maxPrice);
}

// find returns the first match, or undefined
export function findById(products, id) {
  return products.find((product) => product.id === id);
}

// reduce keeps a running total, starting at 0
export function totalPrice(products) {
  return products.reduce((total, product) => total + product.price, 0);
}

// Keep the in-stock products, then take their names
export function inStockNames(products) {
  return products.filter((product) => product.inStock).map((product) => product.name);
}