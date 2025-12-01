let myusername:string = 'Tom';
let myage:number = 20;

type userID = string|number;
let myUserId : userID = 'raisa';
let custID:userID = 123;

console.log(myUserId);

type status = 'pending'|'inprogress'|'completed';
let orderStatus:status = 'inprogress';

type httpStatus = 400|200;

type buttonSize = 'small'|'medium'|'large';
let loginBtn:buttonSize = 'small';

type User = {
    id : string | number,
    name : string,
    salary : number,
    isActive : boolean,
    createdAt : Date
}

let newuser1:User = {
    id : 123,
    name : 'Peter',
    salary : 12.33,
    isActive : true,
    createdAt : new Date()
}
console.log(newuser1);

let newuser2:User = {
    id : 'NV123',
    name : 'Tom',
    salary : 13.33,
    isActive : false,
    createdAt : new Date()
}
console.log(newuser2);

