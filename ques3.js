function processArray(arr) {
  return arr.map(num => {
    if (num % 2 === 0) {
      return num * num; 
    } else {
      return num; 
    }
  });
}

const input = [2, 3, 4, 5, 6];

const output = processArray(input);

console.log(output);

// This script uses the .map() method to transform an array based on a specific condition:
// Logic: It checks each number in the array.
// Action: If a number is even, it squares it; if it is odd, it leaves it unchanged.
// Result: It returns a new array [4, 3, 16, 5, 36] without modifying the original.