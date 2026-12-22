// Brings in the store name, the products and the price formatter
import shopName, { products, formatEGP } from "./catalog.js";

// length counts the items in an array
export function productCount() {
  return products.length;
}

// Uses the imported function to format the price
export function priceTag(product) {
  return formatEGP(product.price);
}

// Uses the imported store name
export function shopHeading() {
  return `${shopName} catalog`;
}