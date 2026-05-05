const add = require("./index");

console.log("Imported value is:", add);

if (add(2, 3) === 5) {
  console.log("Test passed");
} else {
  throw new Error("Test failed");
}