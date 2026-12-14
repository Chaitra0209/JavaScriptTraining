/* Variable 
   ========

Variable = name given to a memory or storage location where we can store data

There are 3 types of variables in JS (keywords below)

1. var (Old/outdated - not used in automation or modern JS ES6)
2. let ( mutable - modern JS ES6)
3. const (immutable - modern ES6)

Syntax
======

keyword variableName = value;

Example
========

let age = 25;
const fname = "Chaitra";

DataTypes
==========

Type of data defines datatypes
JS is a dynamically typed language , so we do not use data types to declare data for a variable

2 types of dataTypes
====================
1. Primitive DataTypes(value basaed)
2. Non-primitive DataTypes (reference/address based)

1. Primitive DataTypes
1.number
2.string
3.boolean
4.null
5.undefined

Added after ES6 version
6.BingInt (NA for Automation)
7.Symbol (NA for Automation)

2. NonPrimitive DataTypes
1.Object
2.Array
3.Class

typeof operator
===============
IS used to understand the type of data used for a variable

*/

console.log("-----------------Number Type-----------------");
/* Any numerical data like positive, negative or decimal integer is stored as number type in JS, 8 byte per number in JSEngine */
let num1 = 100;
let salary = 89.77;
let temperature = -8;

console.log(num1);
console.log(typeof num1);

console.log("Salary is: "+salary);
console.log(typeof salary);

console.log("Temperature is:",temperature);
console.log(typeof temperature);

//Dynamic Behaviour
console.log(num1); //100
num1="Jay";
console.log(num1);// Jay
console.log(typeof num1); // string


console.log("-------------------Boolean type-------------------");
let isActive = true;
console.log("Are all participants active ?"+isActive);
console.log(typeof isActive);

let isEmployed = false;
console.log("Is the user Employed ?:" +isEmployed);
console.log(typeof isEmployed); //boolean

console.log("-------------------String type-------------------");
/* String
   ======
String is a collection of characters
In JS , string is of 2 purpose
1. String is a primitive data type
2. string is also used as Object in JS

we can use below 3 types to declare a string
1. single quotes ' ' 
2. double quotes " "
3. backtick / template string ` `

Note : 
====
We do not have char data type in JS, everthing is just string
*/

let fmane = 'Mithali';
console.log(fname); //Mithali
console.log(typeof fname); //string

let email = "mithali@gmail.com";
console.log(email); //mithali@gmail.com
console.log(typeof email); // string

let location = `USA`;
console.log(location); //USA
console.log.(typeof location); //USA

let ch='p';\
console.log(ch); //p
console.log(typeof ch); //string

//template string usecase : API payload
const myBackground = `I am Chaitra and I have masters in Computer Science.
I have around 8 years of experience in Software QA Industry
and I am AZ-900 Azure Fundamentals certified from Microsoft.`

console.log(myBackground);
console.log(typeof myBackground); // string

let cYear = 2026;

let jsonPayload = `{
"name": "Apple macbook pro 16";
"data": {
    "CPU model": "intel core processor";
    "year" : ${cYear};
    "price": 1849.99;
    "Hard disk size": "1 TB";
}
}`

console.log(jsonPayload);
console.log(typeof jsonPayload);

//How to read data from external variable
let currentYear = 2026;
console.log("Current year is:"+currentYear);
console.log("current year is:",currentYear);
console.log(`current year is: ${currentYear}`);

console.log("------------------undefined type-----------------");
/* If the value of a variable is declared but not initialized, then the value and the data type of such a variable is udnefined */
let age;
console.log(age);
console.log(typeof age);

console.log("------------------null type-----------------");
/*null
==========
null means data which is not known or sometimes we can specify data intentionally null

Interview-ready statement 
===============================
"null is a primitive value, but typeof null returns "object" because of a 
historical legacy behavior." 
typeof null returns "object" because of a historical bug in JavaScript's 
original implementation. Although null is a primitive value, this behavior 
was retained for backward compatibility, so it is now considered a legacy 
behavior of the language. 
*/
let userAddress = null;
console.log(userAddress);
console.log(typeof userAddress);

console.log("------------bigInt-------");
/*
 BigInt is a primitive data type used to represent integers larger 
than the safe integer range of Number.
*/
let num = 687868789810938293874837;
console.log(num);
console.log(typeof num);

//bigInt: for bigint number use n as suffix value
let num2 = 687868789810938293874837n;
console.log(num2);
console.log(typeof num2);

console.log(Number.MAX_SAFE_INTEGER);
let maxSafeInteger = 9007199254740991n;
console.log("Max safe Integer value is:"+maxSafeInteger);
console.log(typeof maxSafeInteger);

let number = 90n;
console.log(number);
console.log(typeof number);

//BigInt calculations
let n1 = 85n;
console.log(typeof n1); //bigint
let n2= 5;
console.log(typeof n2);
let res = n1+n2;
console.log(res);
console.log(typeof res);

console.log("-------Symbol type-------");
/*
Symbol
=========
- Symbol is a primitive data type used to create unique identifiers.
- It is applicable for Object
- To declare unique keys into Js Object we use symbol type


Object
=========
- Any real time entity which has state and behaviour that is object
- Object is instance of clas
- object is non primitive

How many ways are there in Js to declare an Object
====================================================
1. Object literal : key:value
2. Class level object (ES6)

3. constructor function (ES6)
4. Prototype based object

Note : Object is logical and phisical entity
*/
console.log("-----------Js Object Literal-------");
//{}===>Object literal key:value
let user={};
console.log(user); //{}
console.log(typeof user);

let person={
    id:101,
    fname:"Jay"
}
console.log(person);
console.log(typeof person);

//CRUD operations: create/read/update/delete

/*
Read the values of Object
=============================
1.dot notation
----------------------
ObjectName.keyname

2.square bracket notation
--------------------------
objectName['Key'];

By defualt in Js all keys are string type
*/
//how to read properties from object
console.log(person.id); //101
console.log(person['fname']); //Jay
console.log(person["id"]);
console.log(person[`fname`]);

//how to add any new property to existing object: objectName.newProperty=value
person.address="Pune";
console.log(person);



//Any property without value we can not add in lieral object
person.phno;
console.log(person);//{ id: 101, fname: 'Jay', address: 'Pune' }

//modify any existing property from object
person.fname="Chaitra";
person.address="Bengaluru";
console.log(person);

//how to delete any property
//Syntax: delete objectName.key
delete person.id;
console.log(person);

person.address=null;
console.log(person);

//December 12th, 2026
let profile1=Symbol("QA");
console.log(profile1);  //Symbol(QA)
console.log(typeof profile1); //Symbol

let employee={
    empName: 'Sarang',
    empId: 687687
}
console.log(employee);
console.log(typeof employee); //Object

//application1:(Hr) here I wanted to assign PId=101
employee.pid=101;

//application2 (Payroll) here I wanted to assign PId=201
employee.pid=201;

console.log(employee);

//Symbol type will solve this problem : symbole type will create unique properties for same object

let hrAppId=Symbol("pid"); //key1
let payrollAppId=Symbol("pid"); //key2

//Syntax to assign symbol type value /to extract values from symbol type variable :objectName[variableName]
employee[hrAppId]=101;
employee[payrollAppId]=201;
console.log(employee);

console.log(employee[hrAppId]);
console.log(employee[payrollAppId]);
console.log(employee.hrAppID);//undefined
console.log("----------------");

let student1={
    fname:"Kavitha",
    subject: "testing"
}

let student2={
    fname:"Rahul",
    subject: "Development"
}
console.log(student1);
console.log(student2);

//Allocate some unique id to these students
let studentId=Symbol("id");
student1[studentId]=111;
student2[studentId]=222;

console.log(student1);
console.log(student2);

student1[studentId]=105;
console.log(student1);


