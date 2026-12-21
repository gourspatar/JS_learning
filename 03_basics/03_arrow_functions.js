// const user = {
//     username: "Gour S. Pater",
//     price: 999,

//     welcomemessage: function(){
//         console.log(`${this.username}, welcome to this website`);
//         // console.log(this);
        
        
//     }
// }

// user.welcomemessage()
// user.username = "Subho"
// user.welcomemessage()
// console.log(this);

// function lazy(){
//     let username = "Gour"
//     console.log(this.username);
    
// }
// lazy()

// const lazy = function () {
//     let username = "Gour"
//     console.log(this.username);
    
// }
// lazy()

// const lazy = () => {
//     let username = "Gour S. Patar"
//     console.log(this.username);
    
// }
// lazy()

// normal/basic arrow function

// const addnum = (num1 , num2) => {
//     return num1 + num2
// }

// console.log(addnum(7,3))

//--------------- implecit arrow function

// const addnum = (num1 , num2) =>  num1 + num2

// const addnum = (num1 , num2) =>  (num1 + num2)

// console.log(addnum(7,3))

const name = () => ({username:"Gour"})

// console.log(this.username);
console.log(name());

