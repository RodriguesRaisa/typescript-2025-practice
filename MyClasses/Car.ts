class Employee {

    ename: string;
    eage: number;

    constructor(ename: string, eage: number) {
        this.ename = ename
        this.eage = eage
    }

    getEmpInfo(): void {
        console.log(`Employee name is ${this.ename} and age is ${this.eage}`)
    }

}

class Manager extends Employee {

    department: string;

    constructor(department: string,ename:string,eage:number) {
        super(ename,eage);
        this.department = department;
    }

    getManagerInfo():void{
        console.log(`This manager ${this.ename} is managing department ${this.department}`);
    }

}
let e1 = new Employee('Raisa',35);
e1.getEmpInfo();
let m1 = new Manager('Automation','Erison',36);
m1.getManagerInfo();