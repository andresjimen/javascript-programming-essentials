// Global scope
var globalVar = "I am a global variable";
let globalLet = "I am a global let variable";
const globalConst = "I am a global const variable";

console.log(globalVar); // Output: I am a global variable.
console.log(globalLet); // Output: I am a global let variable.
console.log(globalConst); // Output: I am a global const variable.

{
    // Block scope
    var blockVar = "I am a block-scoped variable declared with var";
    let blockLet = "I am a block-scoped variable declared with let";
    const blockConst = "I am a block-scoped variable declared with const";
}

console.log(blockVar);
console.log(blockLet);

function show(){
var functionVar = "I'm a block-scoped var";
let functionLet = "I'm a block-scoped let";
const functionConst = "I'm a block-scoped const";
}
show();

console.log(functionVar); // Throws ReferenceError
console.log(functionLet); // Throws ReferenceError
console.log(functionConst); // Throws ReferenceError