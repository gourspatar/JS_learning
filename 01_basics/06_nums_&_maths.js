const score = 300;
// console.log(score);


// you can declear the variable type before hand too by creating a new object .. like this ---
const num = new Number(500);
// console.log(num);

// there are  few operations you can do with numbers here are few ..

// console.log(num.toString().length);
// console.log(num.toFixed(2));

const otherNumber = 25.15497
// console.log(otherNumber.toPrecision(1));

const cost = 999999999
// console.log(cost.toLocaleString());
// console.log(cost.toLocaleString('en-IN'));

// ---------------------------------------------------------Maths---------------------------------------------------------

// These are few Functions of Math .. we can use or perform

// console.log(Math);
// console.log(Math.abs(-17));
// console.log(Math.round(17.4));
// console.log(Math.floor(17.9));
// console.log(Math.ceil(16.1));
// console.log(Math.min(20,17));
// console.log(Math.max(10,17));


// console.log(Math.random());
// console.log(Math.floor(Math.random() * 10) + 1);

const min = 10;
const max = 20; 

console.log(Math.floor(Math.random() * (max - min + 1 ) + min));


