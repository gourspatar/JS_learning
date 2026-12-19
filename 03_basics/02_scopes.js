const { addTransitionType } = require("react");

a = 67 //global variables have global scope

if (true){
    const a = 10
    let b = 17
    console.log("Inner:" , a); //block variables have block scope

}

console.log("Outer: ", a);

// you cam use global scope variables inside block scope but not vice versa

function one(){
    const username = "Gour"

    function two(){
        const website = "githib"
        console.log(username);
        
    }

    // console.log(website);

    two()
    
}
one()

if (true){
    const username = "Gour_01"
    if(username === "Gour_01"){

        const website = "Github"
        console.log(`My  username is ${username} and website is ${website}`);
        
    }
    // console.log(website);
    
}
// console.log(username);

// ------------- extra -----------------

console.log(addone(5));

function addone(num){   
    return num + 1
}


console.log(addtwo(10));  // you cant do that .. printing a variable before initializing

const addtwo = function(num){ // new type/to store function inside a variable .. and it becomes powerful as a variable can store anything
    return num + 2

}
