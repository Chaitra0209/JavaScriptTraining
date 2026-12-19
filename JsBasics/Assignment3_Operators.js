/* Assignment on Operators

Guess the output?  */

//Q1
console.log(1 + "2" + 3);  //123

//Q2
console.log(1 + 2 + "3"); //123
//Actual output = 33

//Q3
console.log("5" * true); //5 

//Q4
console.log(10 > 5 > 1); //true
//Actual output : false.  I understood why. 10 > 5 = true. but true > true = false

//Q5
/* let a = 2;
    let b = a++ + ++a;  // b = 2 + 4(latest value of a) = 6     
    console.log(a, b);  //4, 6 
*/

//Q6
let a = 3;
console.log(a++ + a++ + ++a); // (3 + 4 + 6)  = 13 

//Q7
console.log(5 * 2 == "10"); // true 

//Q8
let x = 1;
let y = ++x + x++ + x; // y = 2 + 2 + 3 (latest value of x) = 7
console.log(x, y); // 3, 7

//Q9
console.log(10 > 5 && 20 < 30); // (true && true) --> true

//Q10
console.log(null || undefined || "Playwright"); // true
//Actual output : Playwright

/* -----------------------------------------------------------------
JavaScript Practice: Type Coercion & Explicit Conversion
===========================================================

Problem 1 — UI Price and Quantity
A product page returns the following values as strings:   */

let price = "500";
let quantity="3";
//Calculate the total price, expected output = 1500
console.log(Number(price * quantity)); //1500

//Problem 2 — UI Price + Tax
//The UI returns:
let price1 = "1000";
let tax = "200";
//Calculate the final price , expected output = 1200
console.log(Number(price1)+Number(tax));

//Problem 3 — Understand + Coercion.   Consider:
let actual = "100";
let expected = "20";
//What will be the output of 
console.log(actual + expected); //10020

// Problem 4 — Understand - Coercion.     Consider:
let actual1 = "100";
let expected1 = "20";
//What will be the output of 
console.log(actual1-expected1); //NaN
//Actual output : 80 .

/*
Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
*/
let actualPrice = "100";
let expectedPrice = 100;
//Check the result of:
console.log(actualPrice == expectedPrice);  //true
console.log(actualPrice === expectedPrice); //false 

/*  Problem 6 — Fix the Assertion
The following automation code is failing:
*/
let actualPrice1 = "500";
let expectedPrice1 = 500;
console.log(actualPrice1 === expectedPrice1); //false

/*Modify the code so that the assertion gives:
true
*/ 
console.log(actualPrice1 == expectedPrice1);

/*
Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:  */
let timeout = "30000";
//Convert it into a number and print:
// The value
// Its data type
let to = Number(timeout)
console.log(to); //30000
console.log(typeof to); //number 

/*Problem 8 — Order ID
An API returns:  */
let orderId = 12345;
// Convert the order ID into a string and create: ORDER-12345
let oi = "ORDER-"+orderId;
console.log(oi);

/* 
Problem 9 — Boolean API Value
An API returns: */
let status = "true";
//Convert this value into an actual Boolean.
let st = Boolean(status); 
console.log(st);
console.log(typeof st);


/* Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:  */
let qty = "5";
//The expected quantity is:
let expectedQty = 5;
//console.log(qty == expectedQty);
console.log(qty === expectedQty); // Thsi is  valid for Playwright Automation assertions 

/* Problem 11 — Calculate Cart Total
An e-commerce application provides: */ 
let price2 = "799";
let quantity2 = "2";
let discount = "100";
// Calculate: (price × quantity) - discount
console.log((price2 * quantity2)-discount); //Actual and expected output = 1498. Implicit typecase/coersion from string to number
















