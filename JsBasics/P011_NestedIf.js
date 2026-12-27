//Nested if use for dependant scenarios

let score = 35;

if(score > 40)
{
    if(score>=70 && score <=100)
    {
        console.log("A grade");
        
    }
    else if(score >=40 && score <=70)
    {
        console.log("B grade");
        
    }
}
else
{
    console.log("FAIL");
    
}