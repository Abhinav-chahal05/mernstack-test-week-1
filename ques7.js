function createCounter() {
  let count = 0;

  return {
    increment: function () {
      count++;
      return count;
    }
  };
}

const counter = createCounter();

console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());

// This code demonstrates a Closure in JavaScript:
// Encapsulation: The count variable is "locked" inside createCounter, making it private.
// Persistence: The increment function remembers and accesses count even after the outer function has finished running.
// State: Each call to counter.increment() updates and preserves the current value, logging 1, 2, and 3.