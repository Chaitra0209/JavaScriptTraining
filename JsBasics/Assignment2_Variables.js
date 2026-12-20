/* ==========================================
Assignments On Variables
============================
Submission Guidelines
Write code for all questions.
Execute each program in VS Code or Node.js.
Write the expected output before executing the program.
Explain the reason behind every output.
Submit your assignment with JavaScript code and explanations.

Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output.

*/

//Q1
var a = 10;
var a = 20;
console.log(a); //20

//Q2
let a = 10;
a = 20;
console.log(a); //20

//Q3
const a = 10;
a = 20;
console.log(a); // Either error or 10.
// Actual Output : a = 20; TypeError: Assignment to constant variable.

// Q4
console.log(a);
var a = 100; // 100. Because var is fully hoisted. no TDZ
// Actual Output : Undefinied

// Q5 
console.log(a);
let a = 100; //Error - Trying to access a while in TDZ.
// Actual output : ReferenceError: Cannot access 'a' before initialization

//Q6
var x = 10; //Global scope - allowed for var
if (true) {
    var x = 20; //block scope - not allowed for var
}
console.log(x); // 10
//Actual output : 20

//Q7
let x = 10;

if (true) {
    let x = 20;
    console.log(x); //20
}
console.log(x); //10
// Actual output : 20 10 (matched with mine)

// Q8
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name); // Error - Const value cannot be changed. 
//Actual Output : Neha

//Part 2: Understand Variable Scope

//Q9. Identify the scope of each variable.

var a = 10; // G+F scope
let b = 20; // G+B scope 
const c = 30; //G+B scope
// console.log(a); //10
// console.log(b); //20
// console.log(c); //30

function display() {
    var d = 40;  // function scope allowed
    let e = 50;  // function scope NOT allowed 
    const f = 60; // function scope NOT allowed 
    console.log(a); //10
    console.log(b); //20
    console.log(c); //30
    console.log(d); //40
    console.log(e); //50
    console.log(f); //60
}
    //console.log(d); 
    //console.log(e);
    //console.log(f);
display();
/*
Identify which variables are: RESPONSES
- Global scope variables. --> a,b,c
- Function scope variables. --> d
- Block scope variables. --> e,f 
*/

//Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a); //200
}
test();
console.log(a); //100
//Explain variable shadowing - let is used again inside the function() { }, so a new variable is created and assigned 200 
//inside the function only - this is used while executing logic withint the func and then destroyed. That is why
// the value of a prints as global value 100 when printed outside the func.

//Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a); // executes fine because var variables can be accessed globally 
   // console.log(b); //- This line produces error. Because b is let and is block scope - cannot be accessed outside{}
   // console.log(c); //- This line produces error. Because c is const and is block scope - cannot be accessed outside{}
}
demo();
//Identify which statements execute successfully and which produce errors.

//Q12
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x); //10
        console.log(y);  //20
        console.log(z); //30
    }

    inner();
}

outer();

//Part 3: Find the Error

//Q13.Identify and correct the error.

javascript
let a = 10;
let a = 20; //SyntaxError: Identifier 'a' has already been declared

console.log(a); //won't run coz of error in the above line

//Q14 - Identify and correct the error.

javascript
//const name; //SyntaxError: Missing initializer in const declaration
//name = "Priyanka";

//console.log(name);

//Correction 
const name = "Priyanka";
console.log(name);

//Q15. Identify and correct the error.

javascript
{
    const age = 30;
    console.log(age); //correction
}
console.log(age); // age is not defined 



//Q16.Identify and correct the error.
var x = 10;

function test() {
    let x = 20;
    var x = 30; // SyntaxError: Identifier 'x' has already been declared
}

test();


// My self-revision
//Backtick
let fname = `Chaitra`;
console.log(`First name is : ${fname}`);
console.log(typeof fname);

let person = {
    id: 101,
    fname : "Chaitra"
}
console.log(person);
console.log(typeof person);
person.address;
console.log(person);
person.address = "Bengaluru";
person.fname="Sanju";
console.log(person);
delete person.id;
console.log(person);

//Symbol() ==> use case / usage
let employee = {
    empName : "Chai",
    empId: 68687
}

//The above employee Chai works in 2 projects
//One of them is HR Application - assign pid of 101
employee.pid=101;

//Another project is Payroll Application - assign pid of 201
employee.pid=201;

console.log(employee);

let hrAppId=Symbol("pid");
let payrollAppId=Symbol("pid");

employee[hrAppId]=101;
employee[payrollAppId]=201;
console.log(employee);

let x = 10;
function abc()
{
    let x=20;
     console.log(x)
}
console.log(x);
abc(); 

console.log(undefined+1);
