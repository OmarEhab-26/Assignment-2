// trim removes the outer spaces, then make it capitals
export function shout(text) {
  return text.trim().toUpperCase();
}

// Split into words, take each first letter, join them
export function initials(fullName) {
  return fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

// Turns an object into JSON text
export function toJson(product) {
  return JSON.stringify(product);
}

// || uses the fallback when the name is empty or missing
export function displayName(student) {
  return student.name || "Unknown student";
}

// Turns JSON text into an object, then builds the label
export function summaryFromJson(jsonText) {
  const { name, price } = JSON.parse(jsonText);
  return `${name} costs ${price} EGP`;
}