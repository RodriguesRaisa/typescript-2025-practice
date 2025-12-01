export class Employee{

getSalary(empName:string):number{
    if(empName === 'tom')
    {
        return 12.33;
    }
    else if(empName === 'peter')
    {
        return 14.33;
    }
    else
    {
        console.log('emp not found'+empName);
        return -1;
    }  

}

}

//create object of this class

let e = new Employee();
let sal = e.getSalary('peter');
console.log(sal);