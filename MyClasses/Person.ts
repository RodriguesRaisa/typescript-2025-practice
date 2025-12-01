class UserManagement{
    //getUser(id:number):UserManagement;
    //getUser(name:string):UserManagement[];

    private users = [{id:1,name:'Raisa'},{id:2,name:'Alice'},{id:3,name:'Eryll'}];

    getUser(a:any):any{
        if(typeof a ==='number')
        {
            return this.users.find(user =>user.id === a);
        }
        else if(typeof a === 'string')
        {
            return this.users.filter(user =>user.name === a);
        }
        else{
            
        }

    }
}
let usr = new UserManagement();
console.log(usr.getUser(2));
console.log(usr.getUser('Eryll'));