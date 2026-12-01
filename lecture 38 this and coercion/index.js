"use strict"

let name1 = "hello"
console.log(name1);

let student = {
    name : "Subhash",
    printName : function(){
        console.log("hii" , this.name);
    }
}

// let result = student.printName;
student.printName()
// result()


let student2 = {
    name :  "ravi",
    printName : student.printName
}

student2.printName()

 
// function fun1(){
//     let name = "Ritik"

//     function fun2(){
//         console.log(name);
//     }
//     name = "Ajay"
//     return fun2;
// }

// let result2 = fun1()

// result2()


// console.log(this);
// console.log(global === globalThis );

// let a = 7;
// console.log(this.num);

// function fun1(){
//     console.log( this);
// }

// fun1()

