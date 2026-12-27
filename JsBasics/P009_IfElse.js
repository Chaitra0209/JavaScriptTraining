/*
If-else: to validate true and false status/result
*/

//Test for POST request status code 201

let statusCode = 301;
if(statusCode===201)
{
    console.log("POST call is successful");
    
}
else
{
    console.log("POST call failed");
    
}

console.log("------------------------");

let responseCode = 404;

//All success respose code are between 200 and 299

if(responseCode >= 200 && responseCode <=299)
{
    console.log("Successful status code ! ");
    
}
else
{
    console.log("Unsuccessful status code");
    
}


