console.log(a);
console.log(b);

var a = 10;
let b = 20;

function test() {
  console.log(c);
  var c = 30;
}

test();

// This code demonstrates Hoisting and the temporal dead zone in JavaScript:
// var a: Hoisted and initialized as undefined, so the first log prints undefined.
// let b: Hoisted but not initialized; logging it before declaration throws a ReferenceError.
// Function Scope: Inside test(), var c is hoisted to the top of the function, 
// so it logs undefined before being assigned 30.