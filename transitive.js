export const SOMETHING = 1;

console.log("Importing transitive.js and doing tons of work")

function doTonsOfWork() {
  for (const i of Array(10).fill(null).map((_, idx) => idx)) {
    console.log(i)
  }
  console.log("Phew that was hard, ok bye...\n")
}

export const TRANSITIVE_OBJECT = {
  name: "CoolObject",
  age: 100,
  someOtherField: doTonsOfWork()
}

