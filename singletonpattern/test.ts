class EmployeeClass{
    private static employee : EmployeeClass;

    private constructor(){

    }

    public static getEmployeeInstance():EmployeeClass{

        if(EmployeeClass.employee == null)
        {
            this.employee = new EmployeeClass();
        }
        return this.employee;
    }

    public getEmpInfo():void
    {
        console.log('Getting employee info');
    }
}

let e = EmployeeClass.getEmployeeInstance();
e.getEmpInfo();