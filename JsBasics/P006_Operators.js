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

console.log("-----------Unary Operators------------");
/*
Increment (++)
1. Pre-increment  ++number: number = number+1 
Value will increment first and then we will use it. 

2.Post increment number++ : number = number +1 
Value will be used first and then incremented

Decrement (--)
1.Pre decrement  --num: num = num-1
Value will decrement first and then is used.

2. Post decrement num-- : num = num-1
Value will be used first and then decremented.

*/

//Pre increment operation
let x=100;
console.log(x); //100
console.log(++x); //101

//post increment
let y=200;
console.log(y); //200
console.log(y++); //200
console.log(y);

//pre decrement
let u=300;
console.log(u); //300
console.log(--u); //299

//post decrement
let w=45;
console.log(w); //45
console.log(w--); // 45
console.log(w); //44

let i=89;
let j=i++;
console.log(i); // 90
console.log(j); //89

let c=47;
let d=c++;
console.log(c); //48
console.log(d); //47

let p=70;
let q=++p;
console.log(p);  //71
console.log(q); //71

let r=65;
let s=r--;
console.log(r); //64
console.log(s); //65

let t=120;
let m=--t;
console.log(t); //119
console.log(m);  //119

let k= 20;
let n=k-- + k++; // 20 + 19  (20 is latest value of k)  = 39
console.log(k);  // 20
console.log(n); //39

console.log("-----Short hand operators------");
/*
+= -= *= /= (x+=1===> x=x+1)
*/

let d1=10;
console.log(d1); //10
d1+=30; //d1= d1+30
console.log(d1); //40

let n1=50;
n1-=40; // n1=n1-40 = 50-40
console.log(n1); //10

let r1=70;
console.log(r1);
r1*=10; // r1 = r1*10 = 70*10=700
console.log(r1); //700

let h1=60;
console.log(h1); //60
h1/=10; //h1= h1/10 = 60/10 = 6 
console.log(h1); //6

console.log("-------Relational Operators-------");

/*
<,<=,>,>=,!=

Equality
=============
1.loose equality ==
----------------------------
-In loose equality value will coerced(type will convert and then compare) and then value compare
- For edge case it will be true
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality

2.Strict equality ===(recommended)
------------------------------------
Value will compared without any conversion

Test Data
==================
d1=40, h1=6, r1=700, n1=10 r=64 s=65 p=q=71

*/

console.log("Less than < :"+(h1<d1)); //true
console.log("Less than equal to <=: "+(p<=q)); //true
console.log(r1<d1); //false
console.log("Greater than >: "+(r1>r)); //true
console.log("Greater than equal to >=: "+(s>=r)); //true
console.log(d1>=s); //false

//loose equality
console.log("100"==100); //true
//edge case
console.log(undefined == null); //true

console.log("Not equals to !== Or !="+(r!==s)); // true
console.log(p!=q); //false

console.log("----------Logical Operators----------");
/*

c1       c2       c1&&c2(AND)   c1||c2(OR)    !c1(NOT)
true    true        true        true          false  
true    false       false       true           false
false   true        false       true            true
false   false       false       false           true

Test Data
==================
d1=40, h1=6, r1=700, n1=10 r=64 s=65 p=q=71
*/

console.log("----&&----");

console.log((p===q)&&(r1>r));//true
console.log((h1<d1)&&(d1>r));//false
console.log((p!=q)&&(p===q));//false
console.log((r===s)&&(d1>q));//false

console.log("----||----");

console.log((p===q)||(r1>r));//true
console.log((h1<d1)||(d1>r));//true
console.log((p!=q)||(p===q));//true
console.log((r===s)||(d1>q));//false

//! (NOT)
console.log(p===q);//true
console.log(!(p===q));//false

console.log(h1>d1);//false
console.log(!(h1>d1));//true

console.log("----Ternary Operator----");
/*
Ternary Operator is short hand for if statment
Syntax
==============
condition?true:false
*/

let age=4;

//ternary operator
(age>=18)?console.log("Adult"):console.log("Minor");

console.log("----------------------");

if(age>=18)
{
    console.log("Adult");
    console.log("Adult");
    console.log("Adult");
    console.log("Adult");
    }
else
{
    console.log("Minor");
    
}

























