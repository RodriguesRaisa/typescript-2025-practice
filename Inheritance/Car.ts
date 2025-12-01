//Parent class

export class Car{

    // public name:string;
    // public color : string;
    // public price: number;

    // constructor(name:string,color:string,price:number)
    // {
    //     this.name = name;
    //     this.color = color;
    //     this.price = price;
    // }

    //If no constructor present in parent class, then TS will create a hidden constructor
    //Then in child class , you will just put super() with no variables inside a constructor of child class
    
    start():void{
        console.log('car start');
    }

    stop():void{
        console.log('car stop');
    }

}

export class BMW extends Car{

    // public name:string;
    // public color : string;
    // public price: number;

    // constructor(name:string,color:string,price:number)
    // {
    //     //mandatory to call super class constructor and it should be first statement
    //     super(name,color,price);

    //     this.name = name;
    //     this.color = color;
    //     this.price = price;
    // }

    
    //How to get to know that this method is overridden, just mention override keyword in front of method
    override start():void{
        console.log('car start');
    }

    autoParking():void{
        console.log('BMW - auto Parking');
    }

}
