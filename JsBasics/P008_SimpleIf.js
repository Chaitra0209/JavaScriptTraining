/*
Simple If statement used for validating single true condition
*/

console.log("Program started.....");

//validate current year
let cYear = 2026;

if(cYear === 2026)
{
    console.log("current year matched");
    
}
console.log("Program ends........");

/*
BaseUrl validation
================
- test for https/http protocol
- url should be null
- url equality

String Equality
====================
1. For exact match use strict equality operator ===
2. For partial match use includes()
*/

//base url must have https or http protocol
let url = "https://google.com";
if(url.includes("https") || url.includes("http"))
{
    console.log("Url is in valid format");
    
}


console.log("------------------");
//url equality
let actUrl = "https://google.com";
let expUrl = "https://google.com";

if(actUrl===expUrl)
{
    console.log("Base Urls are equal - Test pass !");
    
}


