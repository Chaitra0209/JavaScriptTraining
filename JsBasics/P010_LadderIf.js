/*
Ladder If we can use for multiple conditions evaluation

*/

//validate greater number among 3 and check numbers are equal 

let num1=1000, num2=1000, num3=1000;
if((num1>num2) &&(num1>num3))
{
    console.log(`${num1} is the greater than ${num2} and ${num3}`);
    
}
else if((num2>num1)&& (num2>num3))
{
  console.log(`${num2} is greater than ${num1} and ${num3}`);
  
}
else if(num1 === num2 && num2 === num3)
{
    console.log(`${num1} and ${num2} and ${num3} are equal`);
    
}
else
    {
     console.log(`${num3} is greater than ${num1} and ${num2}`);
     
}

console.log("--------------------");

/*
Test case excutes on Chromium,Webkit,firefox
String Equality
====================
1. For exact match use strict equality operator ===
2. For partial match use includes()
3. To Convert string into uppercase/lowercase
 toUpperCase()  toLowerCase()
*/

let browser="WebKit".toLowerCase(); 

if(browser === "chromium")
{
    console.log("Test case is executing on chromium");
    
}
else if(browser === "firefox")
{
    console.log("Test case is executing on ");
    
}
else if(browser === "webkit")
{
    console.log("Test case is executing on WebKit");
    
}
else{
    console.log("Wrong browser");
    
}


