// A dot reads a key from an object
export function productName(product) {
  return product.name;
}

// Square brackets work when the key is in a variable
export function getField(product, field) {
  return product[field];
}

// Goes into address, then city
export function studentCity(student) {
  return student.address.city;
}

// Destructuring pulls name and price out of the object
export function summarize(product) {
  const { name, price } = product;
  return `${name} costs ${price} EGP`;
}

// ... copies the product, then price is replaced in the copy
export function withPrice(product, newPrice) {
  return { ...product, price: newPrice };
}