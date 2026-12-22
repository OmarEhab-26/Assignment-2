// Puts the value and its type into one sentence
export function describeValue(value) {
  return `${value} is a ${typeof value}`;
}

// Puts the product and price into one sentence
export function priceLabel(product, amount) {
  return `${product} costs ${amount} EGP`;
}

// The comparison already gives true or false
export function isExpensive(amount) {
  return amount > 100;
}

// Over 500 ships free, otherwise 50
export function shippingCost(orderTotal) {
  if (orderTotal > 500) {
    return 0;
  }
  return 50;
}

// Checks from the smallest amount upwards
export function stockLabel(count) {
  if (count === 0) {
    return "Out of stock";
  } else if (count < 10) {
    return "Low stock";
  } else {
    return "In stock";
  }
}