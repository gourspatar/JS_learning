
// function myName() {   // Declaration of a function
//     console.log("G")
//     console.log("O")
//     console.log("U")
//     console.log("R")

// const { useReducer } = require("react")

// }

// myName() // Callinng of Function

function addTwoNumbers(num1 , num2){
    return num1 + num2
}

// console.log(addTwoNumbers(3 , 7))

// const result = addTwoNumbers(7, 3)
// console.log("Result:" , result)

function loginUserMessage(username = "Subho"){ 
    if(username === undefined){   // if(!username) ~ undefined
        console.log("Please enter an username")
        return
    }
    return `${username} just logged in`

}

console.log(loginUserMessage("Gour"))