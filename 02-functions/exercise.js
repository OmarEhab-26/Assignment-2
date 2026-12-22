// Returns a greeting using the name
export function greet(name) {
  return `Hello, ${name}!`;
}

// Arrow function with no braces, so the result is returned automatically
export const double = (n) => n * 2;

// Takes the percentage off the amount
export const applyDiscount = (amount, percent) =>
  amount - (amount * percent) / 100;

// currency is "EGP" unless another one is given
export const formatPrice = (amount, currency = "EGP") =>
  `${amount} ${currency}`;

// Runs fn, then runs fn again on the result
export function applyTwice(fn, value) {
  return fn(fn(value));
}