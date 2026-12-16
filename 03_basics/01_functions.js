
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

// console.log(loginUserMessage("Gour"))

function calculateCartPrice(...num){  // Rest Operator is a used when you don't know the the count of numbers will be passed as prameters
    return num
}

// console.log(calculateCartPrice(100 , 200 , 300))

const user = {
    userName: "Gour01",
    Age: "19"
}

function handelObject(anyObject){
    console.log(`My User-name is ${anyObject.userName} and my age is ${anyObject.Age}`)

}

handelObject({
    userName: "Gour_10",
    Age:"20"
})
// handelObject(user)

const myNewArray = [500 , 1000 , 2000]

function returnSecondValue(getArray){
    return getArray[1]

}

console.log(returnSecondValue(myNewArray))