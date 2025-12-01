export class Customer{

    //Singleton Pattern : You can create only one object of the class
    //You cannot create duplicate objects of the class
    
    //creating reference variable
    //A static variable that will store the one and only instance of Customer.
    //Since it’s static, it belongs to the class itself (not objects).

    private static customer : Customer; //type of customer is Customer Class

    // Private constructor prevents "new Customer()" outside
    //Makes the constructor inaccessible outside the class.
    //This ensures no one can create a new object using new Customer().

    private constructor (){

    }

    //This method will return Customer class object
    //Outside the class , you are not allowed to create class object
    //So in that case, you create this static method which return class object , this static method 
    //can then be called using class Customer
    public static getInstance():Customer{
        if(Customer.customer == null){
            this.customer = new Customer(); //then only i will create the object --> inside class , we can create object
        }
        return this.customer;
    }

    public getInfo():void
    {
        console.log('getting customer info');
    }
}

//You cannot create object of the class directly using new Keyword outside the clss--> reason : Private constructor

let c1 = Customer.getInstance();
let c2 = Customer.getInstance();
//both c1 and c2 are pointing to same object in the memory
console.log(c1 === c2); //true

//Disadvantages of singleton patten:
//1.We cannot achieve parallel execution

c1.getInfo();