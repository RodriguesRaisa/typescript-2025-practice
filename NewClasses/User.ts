export class User {


public name : string;
public age : number;
salary:number; //by default public , good practice to mention public 
readonly shares:number =1000; //this cannot be changed, so we use read only keyword , its kind of final keyword that we have in Java


    constructor(name:string,age:number,salary:number)
    {
    this.name = name;
    this.age = age;
    this.salary = salary;
    }

    drive():void{
        console.log('user is driving'+this.name);
    }
}

//create object of the class User

// let u1 = new User('Raisa',25,34.44);

// console.log(u1.name);
// console.log(u1.age);
// u1.drive();
// u1.age = 35;
// console.log(u1.name,u1.age);
//u1.shares = 30; CT error as its read only , read only and final is same