const school_friends = ["Rabi", "Subham","Ashadul",]
const collage_friends = ["Hasanoor","Deb","Aditya"]

// school_friends.push(collage_friends)
// console.log(school_friends)
// console.log(school_friends[3][0])

// all_friends = school_friends.concat(collage_friends)
// console.log(all)


// const all_combined = [...collage_friends,...school_friends]
// console.log(all_combined) // this is spread operator
// // works the same as concat ..!!

// const num_arr = [2,8,7,[5,8,0],7,82,[8,7,3,[6,7]]]
// console.log(num_arr.flat(Infinity))
// console.log(num_arr.flat(2)) // flat any nested array

// console.log(Array.isArray(["Gour","Subho"]))
// console.log(Array.isArray("Gour","Subho"))
// console.log(Array.from("Gour")) // convers into an array

console.log(Array.from({name: "Gour"})) //Interesting
// you will get and empty obj [] ..you should always initialize or decleare 
// in which basis you want to convert into an array .. key,values,etc 

let num1 = 100
let num2 = 100
let num3 = 100

console.log(Array.of(num1,num2,num3))