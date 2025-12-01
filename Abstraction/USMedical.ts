import { UNHC } from "./UNHC";
import { WHO } from "./Who";

export interface USMedical extends WHO,UNHC{

    //methods declaration - with no method body -- abstract methods
    //This is called abstraction
    //cannot create object instance of the interface
    min_fee:number;
    physio():void;
    cardio():void;
    emergency():void;

    //In an interface ,all 100% abstract methods and also cannot initialize the variable . Only defining allowed
    

}