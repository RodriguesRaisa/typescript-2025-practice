function greetUser(uname:string,age?:number)
{
    if(!age === undefined)
    {
        return `Hello ${uname} and your age is ${age}`;
    }
    else
    {
        return `Hello ${uname}`;
    }
    
}
console.log(greetUser('Raisa'));
console.log(greetUser('Raisa',35));