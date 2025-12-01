function login(username : string,password:string):boolean;
function login(username : string,password:string,role:string):boolean;
function login(username : string,password:string,otp:number):boolean;

function login(username:string,arg2:string,role?:string,otp?:number):boolean{

    if(username && arg2){
        if(typeof arg2 == 'number')
        {
            console.log(`login with ${username} and ${arg2}`);
            return true;
        }
        else if(role)
        {
            console.log(`login with ${username} and ${arg2} and ${role}`);
            return true;
        }
        else
        {
            console.log(`login with ${username} and ${arg2}`);
            return true;
        }
    }
    else{
        console.log('invalid credentials');
        return false;
    }
}

console.log(login('admin','admin123'));
console.log(login('admin',123,'seller'));//CT error