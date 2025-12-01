export class Employee{

    public name:string;
    public age:number; //anywhere
    private salary:number; //only within the class
    protected isActive:boolean;//within the class + child class

    constructor(name:string,age:number,salary:number,isActive:boolean){
        this.name = name;
        this.age = age;
        this.salary=salary;
        this.isActive = isActive;
    }

    // getData():void
    // {
    //     console.log('emp data');
    // }

    public drive():void{
        console.log(this.name);
        console.log(this.salary);
    }

    public getSalary():number{
        return this.salary
    }
}


let e1 = new Employee('Raisa',35,34.44,true);
// console.log(e1);
// //e1.getData();

// console.log(e1.name);
// console.log(e1.age);
//console.log(e1.salary);//not allowed because salary var is private
//console.log(e1.isActive);//not allowed outside class , only allowed inside the class or subclass