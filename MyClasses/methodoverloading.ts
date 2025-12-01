//method overloading not allowed in JS
//but its allowed in TS with limited options

class Calc{

    //Not allowed in following format
    // add(a:number)
    // {

    // }

    // add(a:number,b : number)
    // {

    // }

    //overloaded method signatures/prototypes :They wont have their own method body but common body

    add(a:number,b:number):number;
    add(a:string,b:string):string;
    add(a:string,b:number):string;

    //single implementation

    add(a:any,b:any):any{
        return a+b;
    }
}

let c1 = new Calc();
let result = c1.add(10,20);
console.log(result);

let result2 = c1.add('Hello','JS');
console.log(result2);

c1.add('hello',200);

class ECom
{
    search(name:string,color:string):string[];
    search(name:string,price:number):string[];
    search(name:string,price:number,seller:string):string[];
    search(name:string,price:number,seller:string,zip:number):string[];

    search(name:string,colorOrprice:string|number,seller?:string,zip?:number):string[]
    {
       console.log('searching the product');
       console.log(`${name}--${colorOrprice} - ${seller} --${zip}`);
       return ['abc','cde','efg'];
     }
 }

let e = new ECom();
e.search('macbookPro','white');
e.search('iphone',1000);
e.search('imac',300,'amazon');
e.search('imac',1000,'amazon',75025);
