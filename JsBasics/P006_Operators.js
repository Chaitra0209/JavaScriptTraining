/*
Javascript Operators
========================
1.Arithemetic Operator: +,-,*,/,%
2.Unary operator(perform operations on one operand) ++ --
3.Relational Operators 
---------------------------
>,>=,<,<=,!=, 
equality based operator
---------------------
== (loose equality) vs === (strict equality)

4.Ternary Operator condition?true:false
5.Logical Operator
-----------------------
 &&(AND) ||(OR) !(NOT)
*/

console.log("---------Arithemetic Operators-----");

let num1=100,num2=5;
console.log(num1+num2);//105
console.log("Addition is: "+num1+num2);//Addition is: 1005
console.log("Addition is: "+(num1+num2));//Addition is: 105
console.log("Subtarction is: "+(num1-num2));
console.log("Division is: "+(num1/num2));
console.log("Multiplication is: "+(num1*num2));
console.log("Modulus is: "+(num1%num2));

console.log("-------Interview Question-------");

console.log(90/0);//Infinity
console.log(-180/0);//-Infinity
console.log("Hi"/0);//NaN (Not a number)
console.log("Hi"*100);//NaN
console.log(undefined+100);//NaN
console.log(0/10);//0;
console.log(null/100);//0
console.log(0/0);//NaN
console.log(89.77/0);//Infinity

console.log('-------------');

//Numric representation of null=0
console.log(Number(null));//0

//Numric representation of true =1
console.log(Number(true));//1

//Numric representation of false=0
console.log(Number(false));//0

console.log(Number(undefined));//NaN
console.log(Number("Hi"));//NaN

/*
JavaScript follows a conversion rule:
An empty string converted into a number produces zero.
It treats an empty or whitespace-only string as zero during numeric conversion.
*/
//"" empty string is falsy value 0
let a="";
console.log(Boolean(a));//true
//"" or " " value in number 0
console.log(Number(a));//0