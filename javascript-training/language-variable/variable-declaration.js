//initialization
var a ;
let b;
const c = 20;

//we can initialize var and let later 

//Re-assignment:
var d = 10;
let e = 15;
const f = 25;

d = 30; // valid
e = 35; // valid
//f = 40; // invalid - TypeError: Assignment to constant variable.

//Redeclaration:
var g = 50;
var g = 60; // valid

let h = 70;
//let h = 80; // invalid - SyntaxError: Identifier 'h' has already been declared 
//const i = 90;
//const i = 100; // invalid - SyntaxError: Identifier 'i' has already been declared

//Scope:
{
    var j = 110; // function-scoped
    let k = 120; // block-scoped
    const l = 130; // block-scoped  
    console.log(j); // 110
    console.log(k); // 120      
    console.log(l); // 130
}

console.log(j); // 110
// console.log(k); // 120 - ReferenceError: k is not defined
// console.log(l); // 130 - ReferenceError: l is not defined