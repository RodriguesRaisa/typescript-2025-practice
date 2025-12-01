import { Employee } from "./EmployeeData.ts";

class User extends Employee{

    //mandatory to call parent class constructor if Child class is extending Parent class constructor
    constructor(name:string,age:number,salary:number,isActive:boolean){
        super(name,age,salary,isActive);
    }
   static start():void{

        let u1 = new User('tom',20,3.44,true);
        console.log(u1.name);
        console.log(u1.age);
        console.log(u1.getSalary());
    }
}
User.start();