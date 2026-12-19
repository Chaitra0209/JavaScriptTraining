/* Variable  
   =========

Variable is a name of storage location where we can store data

In js 3 ways are there to declare a variable

var (older/not recommended)
let (mutable)
const (Immutable)

var 
===
- Scope : Global + functional
- var redeclaration and reassignment is allowed
- var is fully hoisted

Modern syntax
=============
let & const

let 
==============
- Scope: Global + Block 
- For Mutable Data use let
- Redeclaration is not allowed but reassignment is allowed
- let is hoisted but let variable declare in TDZ(temporal dead zone) so before declare if we try 
to call that variable you will get reference error

const
=============
- Scope: Global + Block 
- For Immutable Data use const
- Redeclaration & reassignment is not allowed
- const is hoisted but cont variable declare in TDZ(temporal dead zone) so before declare if we try 
to call that variable you will get reference error

Syntax:
===========
keyword variableName=value
Example
============
let id=101;
const fname="Jay";

Types of scopes :
================

1.Global:
Variable declared inside Js file and outside any block,function is called global scope variable
which we can access everywhere in file

2.Functional / Local
Variable declared inside any function then we can access it within function
-var

3.Block scope
- Anything which is enclosed  within {} are called block scope
- variable declares inside block can access within block
- let and const

*/

console.log("-----Redeclaration & Reinialization---------");

//var is allowed to be redeclared and reinitialized
var id = 101;
var id = 201;
console.log(id); //201
var id = "Jay";
console.log(id); //Jay

//reassignment
id=301;
console.log(id); //301
id = "iPhone";
console.log(id); //iPhone

//let id = 1000;
//console.log(id);

console.log("------------");
//let : redeclaration is not allowed & reassignment is allowed

let toolName="Playwright";
//Cannot redeclare block-scoped variable 'toolName'.
//let toolName="Selenium";
//reassignment
toolName="Selenium";
console.log(toolName); //Selenium
toolName="Playwright";
console.log(toolName); //Playwright

console.log("------------");
//const : Redeclaration and Reinitialization is not allowed

const vendorName="Microsoft";
//Cannot redeclare block-scoped variable 'vendorName'.
//const vendorName="HP";
//vendorName="Hp";//TypeError: Assignment to constant variable.

console.log("-----------------------");

/*
Scope:
======
var: Global +functional

let/const: Global + Block

*/

console.log("---------Global scope---------");

var fname = "Chaitra";
let email = "chai@yahoo.com";
const location = "Bengaluru";

// console.log("first name is :", fname);
// console.log("email Id is :"+email);
// console.log("location is :"+location);

console.log("-----calling globalscope data inside function-----");

function show()
{
console.log("first name is :", fname);
console.log("email Id is :"+email);
console.log("location is :"+location);
}

// call
show();

console.log("------functional Scope-----");

function showInformation()
{//local
    var browserName="Chrome";
    let browerVersion=159.56;
    const vName="Google";

    console.log("BrowserName is: "+browserName);
    console.log("BrowserVersion is: "+browerVersion);
    console.log("Vendor name is: "+vName);
}

//call
showInformation();

console.log("----functional data calling outside the function----");

    console.log("BrowserName is: "+browserName);//ReferenceError: browserName is not defined
   console.log("BrowserVersion is: "+browerVersion);//ReferenceError: browerVersion is not defined
   console.log("Vendor name is: "+vName);//ReferenceError: vName is not defined

   console.log("-----------Block scope--------------");

//if block
if(true)
{

    let tool1="Selenium";
    const tool2="Playwright";
    console.log(tool1);
    console.log(tool2);
    
    
}

 //console.log(tool1);//ReferenceError: tool1 is not defined
//console.log(tool2);//ReferenceError: tool2 is not defined

console.log("-------------------------");

var x=10;//global
if(true)
{
    var x=20;//block scope is not applicable for var : value redeclare

}

console.log(x);//20

console.log("--------------");

let y=10;//global
if(true)
{
    let y=20;//block
    console.log(y);//20
    
}

console.log(y);//10

console.log("------------------------------");

let x=10; //global
if(true)
{
   let x=20; //block
   console.log(x); //20 
}
console.log(x); // 10.

console.log("-------------------");

const t = 10; //global

if(true)
{
   const t = 20; //block scope
   console.log(t); //20
}
console.log(t); //10

console.log("_-------------------------");

var a = 10; //global
console.log(a); //10

function test1()
{
   var a = 20; //function 
   console.log(a); //20
   if(true)
   {
      var a = 30; //block scope not applicable for var
      console.log(a); // 30
   }
   console.log(a); //30
}
console.log(a); // 10
test1();
//console.log(a); //10

console.log("-------------------------");

let b=10;
console.log(b); // 10
function test2()
{
   let b = 20; //function scope not applicable for let 
   console.log(b); //20
   if(true)
   {
      let b = 30; //block scope applicable, redeclare also possible
      console.log(b); // 30
   }
   console.log(b); //20 
}

test2();
console.log(b); // 10




