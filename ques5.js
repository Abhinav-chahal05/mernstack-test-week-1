function getActivePremiumUsers(users) {
  return users.filter(user => user.isActive && user.membership === "premium");
}

const users = [
  { id: 1, name: "Alice", isActive: true, membership: "premium" },
  { id: 2, name: "Bob", isActive: false, membership: "premium" },
  { id: 3, name: "Charlie", isActive: true, membership: "basic" },
  { id: 4, name: "David", isActive: true, membership: "premium" },
  { id: 5, name: "Eve", isActive: false, membership: "basic" }
];

console.log(getActivePremiumUsers(users));

// This script uses the .filter() method to extract a specific subset of data:
// Criteria: It checks for users who are both active (isActive: true) AND have a premium membership.
// Result: It returns a new array containing only the users who meet both conditions (Alice and David).