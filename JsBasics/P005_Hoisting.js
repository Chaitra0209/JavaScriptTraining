/*
Hoisting
=============
- Javascript behaviour where declaration always processed before code execution
- Javascript processes declarection during the creation phase before excuting code line by line
- variables and function declarations are processed before any code is executed
- var type variable and function declarations are fully hoisted
- let and const type variable and function expression(Anonymous+Arrow) functions are also
hoisted but they never initializied during creation phase , they remain inside TDZ so 
before initilization we you call you will get Reference error

What is the Temporal Dead Zone (TDZ)? 
The Temporal Dead Zone (TDZ) is the time between when a variable 
is hoisted and when it is initialized (assigned a value) in the code. 
During this period, accessing the variable will throw a 
ReferenceError — even though the variable exists in memory.


*/

//calling functions
testRegister();

//testLogin();//ReferenceError: Cannot access 'testLogin' before initialization

//testSearch();//ReferenceError: Cannot access 'testSearch' before initialization

//var is fully hoisted
console.log(x); //undefined 
var x=100;
console.log(x); //100

console.log("------");

//console.log(y);//ReferenceError: Cannot access 'y' before initialization
let y=200;
console.log(y);//200
//console.log(pi);//ReferenceError: Cannot access 'pi' before initialization
const pi=3.14;

console.log("--------------------");
//function declaration is fully hoisted but function expressions are not fully hoisting

function testRegister()
{
    console.log("Test register feature....");
    
}
let testLogin=function()
{
console.log("Test login feature.....");

}
let testSearch=()=>{
    console.log("Test search Feature.....");
    
}


testRegister();
testLogin();
testSearch();