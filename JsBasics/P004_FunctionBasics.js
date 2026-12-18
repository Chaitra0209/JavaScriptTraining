/*
To perform functionality group of statement we define within function

Js support two types of function
==================================
1.Function declaration
2.Function Expression
    2.1. Anonymous function(function without name)
    2.2. Arrow function (short hand function)
*/

console.log("----------function declaration------");

function test1()
{
    console.log("function declaration will be called");
}

//call
test1();
console.log(typeof test1); //function 

console.log("--------------Anonymous function-------------");
let test2=function()
{
 console.log("Anonymous function is calling....");
}

//call
test2();
console.log(typeof test2);//function

console.log("----------Arrow function------");

let test3=()=>{ console.log("Arrow function is calling....");};

//call
test3();
console.log(typeof test3);//function


