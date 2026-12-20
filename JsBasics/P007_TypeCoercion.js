/*
Type Castig
==============
- One type of data we are converting into other type
- applicable for string,number and boolean

1.Implicit Casting
===================
- automatic convesion which is processed by JsEngine
- Also known as Type Coercion


2.Explicit Casting
========================
- Manually converting data from one type to other type
Number() constructor
String() constructor
Boolean() constructor

Rule
=========
For type conversion data type must be compatible

Boolean Conversion
=============
truthy vs falsy values

*/
console.log("-------string conversion---------");
/*
number/boolen====>string

when as expression combines string,number,boolean values with + operator
then number and boolean data will automatically convert into string
and string concatinates these values

*/

let e1="200"+100+true; // here 1oo and true both coerced into string
console.log(e1); // 200100true
console.log(typeof e1); //string

let e2=100+50+true+"90"; //100+50+true(1)=151 then this coerced into string
console.log(e2); //15190
console.log(typeof e2); //string

console.log(50+true);//51
console.log("50"+true);//50true

let e3=100+false+"50"+true
console.log(e3);//10050true
console.log(typeof e3);//string

console.log("Hello"+90+true);//Hello90true

console.log("-----Number conversion-----");
/*
string/boolen====>number

when as expression combines string,number,boolean values with arithemetic (-,*,/,%) operator
then string if it is compatible and boolean data will automatically convert into number

*/

let x="Hello"-100;
console.log(x); // NaN
console.log(typeof x); //number

let y="200"-100+true; //here "200" coerced into number 200-100=100+true(1)=101
console.log(y); //101
console.log(typeof y); //number

let z=100-"50"/true; 
console.log(z); //100-50 (string 50 is coerced to number) = 50/1 ===> 50
console.log(typeof z); //number

console.log("90"-"30"+true);//61
console.log(100-false);//100

//BODMAS
let e4=true*"100"-"50"*3; // 1* 100 -   150 = 100 - 150 
console.log(e4); //-50
console.log(typeof e4); //number

console.log("------Explicit Conversion---------");

let s1="1234";
console.log(s1);
console.log(typeof s1);//string
console.log(s1+100);//1234100
//string--->number
let stringToNumberData= Number(s1);
console.log(stringToNumberData); //1234
console.log(typeof stringToNumberData); //number
console.log(stringToNumberData+100); // 1334

console.log(Number("Hello")); //NaN
console.log(Number(true));//1 

console.log("------String constructor-----");
let n1=897;
console.log(n1);
console.log(typeof n1);//number
//number--->string:String()
let numToStringData=String(n1);
console.log(numToStringData);//"897"
console.log(typeof numToStringData);//string

/*
Validate amount is less than 10000

*/
let bill="Total amount is 16000";
//extract "6000" to 6000
let arr=bill.split(" ");
let data=Number(arr[3]);
console.log(data);
console.log(typeof data);
//validate amount 
if(data<10000)
{
    console.log("Valid data .... Test pass ! ");
    
}
else{
    console.log("Invalid data ... Test fail");
    
}

console.log("---------Boolean Conversion-----------");
/*
truthy values
=================
- Any true value in boolean context is called truthy
- For Example: non zero number,non empty string

falsy values
==================
- Any false value in boolean context is falsy
- 5 falsy values
- Example: 0,"",NaN,null,undefined
*/
console.log(Boolean(-90));//true
console.log(Boolean("Jay"));//true
console.log(Boolean(10));//true
console.log(Boolean(78.66));//true
console.log(Boolean("J"));//true
console.log(Boolean(" "));//true

console.log("-----------------");

console.log(Boolean(0));//false
console.log(Boolean(""));//false
console.log(Boolean(null));//false
console.log(Boolean(NaN));//false
console.log(Boolean(undefined));//false


















