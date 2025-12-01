//We cannot create an object of the interface

import { MaxHospital } from "./MaxHospital.ts";

let mx = new MaxHospital();
mx.physio();
mx.cardio();
mx.pedia();
mx.ent();
mx.gastro();
mx.emergency();
mx.opt();
mx.research();//overridden method of Max Hospital
mx.covidVaccination();
mx.publishMedicalNews();