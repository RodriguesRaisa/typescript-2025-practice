export class singleton{

    //1.Private Static Instance of type Class
    private static customer: singleton;

    //2.Private Contructor
    private constructor(){

    };

    //3.Static Method to get instance
    public static getInstance():singleton {

        if(singleton.customer == null){
            this.customer = new singleton();

        }
        return this.customer;
    } 

    //Public method
    public getInfo():void{
        console.log('Getting info');
    }

}

//Usage
let s1 = singleton.getInstance();
s1.getInfo();