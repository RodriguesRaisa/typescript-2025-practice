import { IndianMedical } from "./IndianMedical.ts";
import { USMedical } from "./USMedical.ts";
import { UKMedical } from "./UKMedical.ts";
import { Medical } from "./Medical.ts";

export class MaxHospital extends Medical implements USMedical, UKMedical,IndianMedical{
    billing(): void {
        console.log('Admin -- billing');
    }
    
    //UNHC
    publishMedicalNews(): void {
        console.log('UNHC -- publish medical');
    }
    
    min_fee:number;

    //common
    emergency(): void {
       console.log('emergency');
    }

    //WHO
    covidVaccination(): void {
        console.log('WHO - Covid');
    }

    //Override not allowed in interface

    //USMedical 
    physio(): void {
        console.log('US -- Physio');
    }
    cardio(): void {
        console.log('US -- cardio');
    }

    //UKMedical
    oncology(): void {
        console.log('UK Medical -- oncology');
    }
    pedia(): void {
        console.log('UK Medical -- pedia');
    }
    dental(): void {
         console.log('UK Medical -- dental');
    }

    //IndiaMedical
    gastro(): void {
       console.log('India Medical -- gastro');
    }
    ent(): void {
        console.log('India Medical -- ent');
    }

    //Max:individual:
    opt():void{
        console.log('max-opt');
    }

    //override:
    override research():void{
        console.log('Max -- research');
    }

}