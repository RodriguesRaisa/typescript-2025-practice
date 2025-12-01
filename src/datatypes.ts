let username:string = 'Naveen';

//varname : username
//type : string
//value : Naveen

let marks : number = 12.33;
console.log(marks);
console.log(typeof(marks));

let age:number = 30;
console.log(age);

let isActive: boolean = true;

//array:dynamic + homogenous(only similar type of data it can hold)
let num: number[] = [10,20,30];
num.push(40);
console.log(num);

let browser:string[] = ['chrome','ff','edge'];
console.log(browser);

//Array with generics:
let names:Array<string> = ['Tom','Peter'];
console.log(names);

//tuple: fixed length array:Heterogenous
let person: [string,number] = ['Raisa',30];
console.group(person);
person.push(40);
console.group(person);//40 added at the end

let empdata : [string,string,number,number,boolean]=['naveen','MS',20,12.33,true];
console.log(empdata);

//instead of this we can write it as

let empInfo : [id:number,salary:number,name:string,isActive:boolean]=[101,1200,'Raisa',false];
console.log(empInfo);

//enum:collection of constants 
enum Browser {
    chrome = 'google chrome',
    firefox = 'mozilla firefox',
    edge = 'microsfot edge',
    safari = 'apple safari'
}
console.log(Browser.chrome);

let data:any  = 45;
data = 'playwright';
data = true;
data = 120;
data = 12.33
console.log(data);

//unknown
let value : unknown = 'hello';
console.log(value);

if(typeof value === 'string')
{
    console.log(value.length);
}

function add(x:number,y:number):number  //:number is a return type
{
    return x+y; //number
}
let s1:number = add(10,20);
console.log(s1);