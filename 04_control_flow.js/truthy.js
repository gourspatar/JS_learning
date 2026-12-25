// const userEmail = "Gour@77.fc"

// if (userEmail) {
//     console.log("Got usr email");
    
// }else{
//     console.log("Don't havr user eamil");
    
// }

// These are some falsy values .. like the program will assume them as false

// false, 0 , -0, BigInt 0n , "" , null , undefined , NaN

// Truthy Values

//"0", 'false' , " " , [] , {} , function(){}

// If you want to check if a array is empty or not 

const userEmail = []

if (userEmail.length === 0) {
    console.log("Array Is empty");
    
}

const emptyObj = {}

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
    
}

// Nullish Coalescing Operator (??): null Undefined

let var1;

// var1 = 10 ?? 17
// var1 = undefined ?? 17
// var1 = undefined ?? null

var1 = null ?? 10 ?? 17  // will print whatever the first val is

console.log(var1);

// Ternary Operator

// condition ? true : false

const howMuchBlack = 10

howMuchBlack >= 7 ? console.log("You are too Black") : console.log("You Are Less Black");

