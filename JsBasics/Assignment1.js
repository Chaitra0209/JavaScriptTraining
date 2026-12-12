/* Datatype Assignments
=============================== 

1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.

*/ 

/*  Code for Task 1 i nthe 1st Assignment   */
let num1 = 25;
let str1 = "JavaScript";
let bool1 = true;
let und1;
let abc = null;
let num2 = 123.45;
let num3 = 12345678901234567890n;
let s = Symbol("id");

console.log(num1);
console.log(typeof num1);
console .log(str1);
console.log(typeof str1);
console.log(bool1);
console.log(typeof bool1);
console.log("__________________________________");
console.log(und1);
console.log(typeof und1);
console.log("__________________________________");
console.log(abc);
console.log(typeof abc);
console.log("__________________________________");
console.log(num2);
console.log(typeof num2);
console.log("__________________________________");
console.log(num3);
console.log(typeof num3);
console.log("__________________________________");
console.log(s);
console.log(typeof s);

/* 2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables  
*/ 

let str2 = "First HW";
let num4 = 777;
let bool2 = false;
let und2;
let pqr = null;
let num5 = 987654321123456789n;
let s1 = Symbol("What is this ? ");
let obj1 = {
    name:"Chaitra",
    age: 39,
    Address: "Jayanagar, Bengaluru"

};

console.log(str2);
console.log(num4);
console.log(bool2);
console.log(und2);
console.log(pqr);
console.log(num5);
console.log(s1);
console.log(obj1);



/*    3. Predict the Output
Without running the code, predict the output:             */
console.log(typeof 100);  //Number
console.log(typeof "100"); //String
console.log(typeof true); //Boolean
console.log(typeof undefined); //undefined
console.log(typeof null); //Object
console.log(typeof 100n); //BigInt


/* 4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.  */

const studentName = "Rahul";
let studentAge = 13;
let studentPercentage = "90%";
const hasCompletedCourse = true;
let studentGrade = 8;
/*  OR  can create Student object with key value pairs of the above values ?    */

let student = {
    name: "Rahul",
    age: 13,
    percentage: "90%",
    hasCompletedCourse: true,
    grade: 8
};
console.log(student);


/*  5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.

Then answer:
1. What is the difference between undefined and null?
Ans. Undefined is a variable that has been declared but not initialized i.e not assigned any value. 
Null means absence of a value for a variable i.e a variable has been declared and initialized to NO value. 

2. What does typeof userName return?
Ans. typeof UserName returns "undefined". 

3. What does typeof userEmail return?
Ans. typeof userEmail returns "object".

4. Why is typeof null considered unusual in JavaScript?  
Ans.  typeof null is object - this is because when Js was created in 1995, they coded typeof null to be object. If they change it now, 
js code will break. So for backward compatibility purpose, they have retained typeof null as object itself and this is a known bug in js  */

let userName;
console.log(userName);
console.log(typeof userName);

let userEmail = null;
console.log(userEmail);
console.log(typeof userEmail);

let price = "100";
console.log(price + 20);
console.log(price - 20);
console.log(Number(price) + 20);


/*  My own self- practice   */

console.log(null == undefined);  //true
console.log(null === undefined);   //false
const userPayload = {
    name: "Rahul",
    middleName: undefined,
    email: null
};
console.log(JSON.stringify(userPayload)); // {"name":"Rahul", "email":"null"} 


console.log(Boolean(""));        // Empty text from an input field  O/P : fasle
console.log(Boolean("false"));   // String "false" from an HTML attribute O/P: true
console.log(Boolean(0));      // 0 matching elements found  O/P: false
console.log(Boolean([]));    // Empty array of elements  O/P: true. because [] = empty array and arrays , even empty ones are OBJECTS in JS

/* In your Playwright test, page.locator('.total').textContent() returns "  $1,250.50  ".
Write 2–3 lines of JavaScript to:
1. Remove the spaces, $, and , from the string.
2. Convert it into a number.
3. Create a boolean variable isMatch that checks if it strictly equals 1250.5  */

let price1 = "$1,250.50";
price1 = price1.replace("$", "").replace(",", "").trim();
price1 = Number(price1);
let isMatch = (price1 === 1250.5);
console.log(isMatch);










