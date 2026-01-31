function sayHello() {
  console.log("Hello");
}

sayHello();

var sayHi = function () {
  console.log("Hi");
};

sayHi();

// This code highlights the difference between Function Declarations and Function Expressions:
// sayHello (Declaration): Fully hoisted, meaning you can call it even before it's defined in the code.
// sayHi (Expression): Defined using var, so only the variable name is hoisted (as undefined).
// It cannot be called until the assignment is reached.
// Execution: Both log their respective messages because they are called after their definitions in this specific snippet.