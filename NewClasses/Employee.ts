export class Util{

//If i dont want child class to be created of parent class 
//I will create Private constructor

    private constructor(){};

    //I will create method with static keyword so that they can be called outside class using class name
    static readPDF() : void{
        console.log('read pdf');
    }

    static writeExcel() : void{
        console.log('write to excel');
    }

}

// export class Person extends Util{

// } // CT error : cannot extend Parent class


// let e1 = new Util(); //CT error because Employee has private constructor

Util.readPDF();
Util.writeExcel();

//If in case if you dont add private constructor, 
//Other users can create objects and try to access the methods , variables or they can try to extend the class
//How to prevent object creation or inheritance ? Create Private constructor
//Always a good practice to create private constructor for utility based classes
//Singleton pattern uses 