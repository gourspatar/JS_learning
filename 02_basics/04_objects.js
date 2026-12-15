// const tinderUser = new Object()  # Singletone abj
const tinderUser = {}

tinderUser.id = "hebla_67"
tinderUser.name = "Subham"
tinderUser.isLoggedIn = true

// console.log(tinderUser);

const regularUser = {
    fullname:{

        userfullname:{

            firstname:"Gour",
            middlename:"Sundar",
            lastname:"Patar"

        }
    }
}

// console.log(regularUser.fullname.userfullname);

const obj1 = {1:"a",2:"b"}
const obj2 = {3:"c",4:"d"}
// const obj3 = {obj1 , obj2}  //{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }

// const obj3 = Object.assign({},obj1,obj2) // (target,sources...)
// console.log(obj3) //{ '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

const obj3 = {...obj1,...obj2}
// console.log(obj3);

// multiple objects  or nested objects in an array

const users = [
    {
        id:"67",
        name:"Rabi",
        email:"rabi@gmail.com"
    },
    {


    },
    {

    },
    {


    }
]

users[1].name

// console.log(Object.keys(tinderUser)) // array of keys
// console.log(Object.values(tinderUser)) // array of values
// console.log(Object.entries(tinderUser)) // key value pair array ..

console.log(tinderUser.hasOwnProperty('id')) // keys not values chhecking

const course = {
    courseName: "Js Mastery",
    Price: "000",
    Instructor: "Self"

}

// console.log(course.Instructor) 

const {Instructor , Price} = course // const {what u wanna get} = from which obj you wanna get that

// api response can be in an object or in array format 
// they all are jason tho

// console.log(Instructor)
// console.log(Price)

// {
//     "name": "Gour",
//     "courseName": "Js mastery",
//     "price": "free"

// }

// Array ----
[
    {},
    {}
]

// Our motive is to get the api respose .. no matter in Obj or Array 
// So That we can perform operations with that .. s
