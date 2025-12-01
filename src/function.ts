function add(x: number , y :number):number{
    return x+y;
}
let res : number = add(10,20);
console.log(res);

function print():void{
    console.log('Some info');
}
print(); //This is void in nature , means no return

function clickElement(element : string):void
{
    console.log(`Click on element ${element}`);
}
clickElement('Login Button');

/**
 * This function is checking the element on the page
 * @param element 
 * @param timeout 
 * @returns it returns a boolean value
 */

function isElementDisplayed(element : string,timeout:number):boolean
{
    let isElementAvailable = true;
    if(isElementAvailable)
    {
        console.log(`Element is present on the page ${element} within timeout ${timeout}`);
        return true;
    }
    else{
        console.log('element is found');
        return false;
    }
}
if(isElementDisplayed('username',10))
{
    clickElement('username');
}

function getData():string[]{
    console.log('get data...');
    return ['macbook','canon','iphone'];
}
console.log(getData());

//if a function will never return anything
//1.function will throw error
// function gethrowError(mesg : string):never{
//     throw new Error(mesg); //Error and exception is same in JS
// }
// gethrowError('browser not found...');

//2.function will give infinite loop
// function throwErrorInfinite():never
// {
//     while(true)
//     {
//         console.log('Keep Running');
//     }
// }
// throwErrorInfinite();

function getUserData():{}
{
    return {
        name:'Raisa',
        age: 35
    }
}
let user = getUserData();
console.log(user);