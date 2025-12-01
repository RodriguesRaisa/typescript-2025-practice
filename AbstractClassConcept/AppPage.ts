//Abstract class is the one that has both abstract method and non-abstract method
//With abstract class multiple inheritance is not allowed, hence we use interfaces

//In Interface - only and only abstract methods

export abstract class Page {

    name: string;
    timer: number;

    constructor(name: string, timer: number) {
        this.name = name
        this.timer = timer
    }

    abstract title(): void; //explicitly mention abstract to identify
    abstract url(): void;

    //can we have abstract class constructor ? Yes

    loadingTime(): void {
        console.log('page---loading');
    }
}

export class LoginPage extends Page {

    //If the child class has constructor then which constructor will be called

    declare name: string;
    declare timer: number;

    constructor(name: string, timer: number) {
        super(name,timer)
        this.name = name
        this.timer = timer
    }

    override title(): void {
        console.log('Login Page title');
    }
    override url(): void {
        console.log('Login page url');
    }

    override loadingTime(): void {
        console.log('Login page --loading 2 secs');
    }

    login(username: string, password: string): void {
        console.log('login with -' + username, password);
    }

}

let lp = new LoginPage('Raisa', 200); //We can create object of child class of an abstract class but not of abstract class
console.log(lp.name, lp.timer);
lp.title();
lp.url();
lp.loadingTime();
lp.login('admin', 'admin');
