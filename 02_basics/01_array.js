//  Array

const myArr = [0,16,20,30,67,56]
// const myHeros = ["Luffy","Goku","Daniel"]

// const myArr2 = new Array(5,8,6,2)
// console.log(myArr[3]);
// console.log(typeof(myArr2)) // Object

// Array MMethods 

// myArr.push(10)
// // console.log(myArr)
// myArr.pop()
// // console.log(myArr)

// myArr.unshift(17)
// console.log(myArr)
// myArr.shift(17)
// console.log(myArr)

// - - - -- -- - - - -Boolean Type Return - -- -- --- -

// console.log(myArr.includes(17))
// console.log(myArr.includes(0))

// console.log(myArr.indexOf(67))

// const newArr = myArr.join()

// // console.log(myArr)
// console.log(newArr)
// // console.log(typeof(newArr))


// - --- -- -- Slice $ Splice -- -- -- 

const mna1 = myArr.slice(0,2);

console.log(mna1)

const mna2 = myArr.splice(0,2);

console.log(mna2)

// slice() returns a shallow copy of a portion of an
// array without modifying the original, whereas 
// splice() modifies the original array in place by 
// removing, replacing, or adding elements