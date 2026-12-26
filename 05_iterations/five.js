const names = ["Gour","Jazzy","Harsh"]

names.forEach(function (val){
    // console.log(val);
    
})

names.forEach( (item)=>{
    // console.log(item);
    
})

// function


function printMe(item){
    // console.log(item);
    
}

names.forEach(printMe)

// ----------------

names.forEach((val,index,names)=>{
    // console.log(val,index,names);
    
})

const myCoding = [
    {
        languageName : "JavaScript",
        languageFileName: "js",
    },
    {
        languageName :"Python",
        languageFileName:"py"
    }
]

myCoding.forEach((val)=>{
    console.log(val.languageName);
    
})
