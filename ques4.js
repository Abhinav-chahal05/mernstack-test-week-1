const shoppingCart = [
  { itemName: "Wireless Mouse", itemPrice: 25 },
  { itemName: "Gaming Monitor", itemPrice: 300 },
  { itemName: "USB-C Cable", itemPrice: 15 },
  { itemName: "Mechanical Keyboard", itemPrice: 120 },
  { itemName: "Webcam", itemPrice: 85 }
];

const sortedCart = [...shoppingCart].sort(
  (a, b) => a.itemPrice - b.itemPrice
);

console.log(sortedCart);

// This script sorts a list of products by price in ascending order:
// Cloning: [...shoppingCart] creates a copy to avoid changing the original list.
// Sorting: The .sort() method compares prices (a.itemPrice - b.itemPrice).
// Result: It produces a new array with items ordered from cheapest to most expensive.