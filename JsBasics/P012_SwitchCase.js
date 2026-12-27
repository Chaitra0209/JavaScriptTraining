/*
-Switch case use to validate multiple conditions
-Performance wise switch case is better than ladderif/nestedif

break
===========
- break is applicable for switch and loop
- break will exit control from switch scope/loop scope

Syntax:
=======
switch (key) {
    case value:
        
        break;

    default:
        break;
}


*/

//traffic signal

let color="blue"

switch(color) 
{
    case 'green':
        console.log("GO");
        break;

    case 'yellow':
        console.log("READY");
        break;

    case 'red':
        console.log("STOP");
        break;

    default:
        console.log("Color Error");
        break      
}

console.log("--------------");

//Browser validation

//Key === value

let browserName="EDGE".toLowerCase();

switch(browserName)
{
    case "chromium":case "Chromium":case "Chrome": case "edge":
        console.log("TEst case is executing on Chromium browser");
        break;

    case "webkit":case "WEBKIT":
        console.log("Test case is executing on Webkit");
        break;

    case "Firefox":case "firefox":
        console.log("Test case is exe3cuting on firefox");
        break;

    default:
        console.log("Wrong browser");
        break;
        
        
        
        
}