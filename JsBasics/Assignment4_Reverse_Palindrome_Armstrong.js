// How to find reverse of a number 
let num=312, rev;
let s = "";

while(num>0)
{
    rev=num%10;  // this will single out digits one by one from ones place, so first we get num=5,then 4, then 7
    num=Math.floor(num/10); //with this we get the rest of the digits without the singled out digit - 74, 7
    s=s+rev;
}
console.log("Reverse of the number is "+s);

//How to check if a number is palindrome ? 
let num1=525, rev1 ;
const numb1=num1;
let s1="";

while(num1>0)
{
    rev1=num1%10;
    num1=Math.floor(num1/10);
    s1=s1+rev1;
}
s2=Number(s1)
console.log("Reverse of the number is "+s2);

if(s2 === numb1)
{
    console.log("The number "+numb1+" "+"is a palindrome");    
}
else
{
    console.log("The number "+numb1+" "+"is not a palindrome");
    
}

//To check if a number is an armstrong number 
let num2=153, k=0, l=0, m=0;
const num3="153";
let s3="", s4="";

while(num2>0)
{
  l=num2%10;
  k++;
  num2=Math.floor(num2/10);

}
console.log("Total number of digits in the number is :"+k);
//while (num3.length !=null)
//{
    for(let i=0;i<num3.length;i++)
    {
       s3=Math.pow(num3[i],k);
       l=Number(s3)
       m=m+l;
    
    }
      
//}
s4=String(m)

if(s4 === num3)
{
    console.log("The given number "+num3+" "+"is an armstrong number");
    
}
else
{
    console.log("The given number "+num3+" "+"is NOT an armstrong number");
    
}



