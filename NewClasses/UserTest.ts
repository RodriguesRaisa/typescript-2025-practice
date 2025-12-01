import { BMW } from "../Inheritance/Car.ts";
import { User } from "./User.ts";

let u1 = new User('Raisa',35,34.44);
u1.drive();
console.log(u1.shares);

let bm = new BMW();
bm.start();
bm.stop();
bm.autoParking();