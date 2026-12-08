// Singleton
// object literals

const mySym = Symbol("key")


const jsUser = {
    name : "Gour",
    "full name" : "Gour sundar patar",
    [mySym] : "My key",
    age :19,
    location : "Kolkata",
    email : "gour@mycompany.com"
}


// console.log(jsUser.email);
// console.log(jsUser["email"])
// console.log(jsUser["full name"])
// console.log(jsUser[mySym])

// jsUser.email = "Gour@myanothercompany.com"
// // Object.freeze(jsUser) // cant alter the object from now on
// jsUser.email = "Gour@CEOofmycompany.com"
// // console.log(jsUser);


jsUser.greeting = function(){
    console.log("Hello Js User");

}

jsUser.greeting = function(){
    console.log(`Hello Js User,${this["full name"]}`);

}

console.log(jsUser.greeting()) 
