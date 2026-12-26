// for of loop

// [{},{},{}]
// ["","",""]

const number = [1,2,3,4,5]

for (const num of number ) {
    // console.log(num);
    
}

const greetings = "Hello World !!"

for (const greet of greetings) {
    // console.log(greet);
    
}

// Maps

const map = new Map()
map.set("10","Messi")
map.set("7","CR7")

// console.log(map);

for (const [key,value] of map) {
    console.log(key);
    
}
