for(let i=1;i<=50;i++)
{
    if(i % 3 === 0 && i % 5 ===0)
{
    console.log("fizzbuzz")
}
else if(i % 3 === 0)
{
    console.log("fizz")
}
else if(i % 5 == 0)
{
    console.log("buzz")
}
else
{
    console.log(i)
}
}
//gcd program
let num1=12
let num2=24;
let gcd=0;
for(let i=1;i<=num1 && i<= num2;i++)
{
    if(num1 % i === 0 && num2 % i === 0)
    {
        gcd = i;
    }
}console.log(gcd)
//sum of multiples
sum=0;
for(i=1;i<=49;i++)
{
    if(i % 3 == 0 || i % 5 == 0)
    {
        sum += i;
    }
}
console.log(sum)
//pattern printing
for(let i=1;i<=5;i++)
    {
        let star =``
    for(j=1;j<=i;j++)
{
star += "*";
}
console.log(star)
    }
//
for(let i=1;i<=5;i++){
    let star = ``
for(let j=6-i;j>=1;j--)
{
    star += "*"
}
console.log(star)
}