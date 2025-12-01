class Admin {
    public readonly userId: number;
    public name: string;
    public privileges: string[]=[];
    public email?: string;
    public phoneNumber: number;

    constructor(userId: number,name: string) {
        this.userId = userId
        this.name = name
    }

    public getInfo():string{
        return `UserId:${this.userId},Name:${this.name},Privileges:${this.privileges.join(',')},
        Email:${this.email?? 'NA'},PhoneNumber:${this.phoneNumber??'NA'}`;
    }

   setPrivileges(privileges:string[]):Admin{
    this.privileges = privileges;
    return this;
   }

   setEmail(email:string):Admin{
    this.email = email;
    return this;
   }

   setPhoneNumber(phoneNumber:number):Admin{
    this.phoneNumber = phoneNumber;
    return this;
   }

   build():Admin{
    return this;
   }

}

let admin1 = new Admin(101,'Raisa');
admin1.setPrivileges(['create user','delete user']).setEmail('test@gmail.com').build();

let admin2 = new Admin(102,'Eryll');
admin2.setPrivileges(['create user']).setEmail('test123@gmail.com').build();
console.log(admin1.getInfo());
console.log(admin2.getInfo());

