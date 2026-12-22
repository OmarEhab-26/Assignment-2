import { findProduct, findAllProducts } from "./fake-db.js";

// await waits for the product before reading its name
export async function productName(id) {
  const product = await findProduct(id);
  return product.name;
}

// Waits for the product, then builds the label
export async function priceLabel(id) {
  const { name, price } = await findProduct(id);
  return `${name} costs ${price} EGP`;
}

// If the lookup fails, catch returns "Not found"
export async function safeProductName(id) {
  try {
    const product = await findProduct(id);
    return product.name;
  } catch (error) {
    return "Not found";
  }
}

// Gets all products, keeps those in stock, takes their names
export async function namesInStock() {
  const products = await findAllProducts();
  return products
    .filter((product) => product.inStock)
    .map((product) => product.name);
}