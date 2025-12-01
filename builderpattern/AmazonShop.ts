export class Shop{

    //private constructor

    private constructor(){

    }

    //Every method of the class will return the current class object : Shop in Builder pattern
    login():Shop{
        console.log('login to app');
        return this; //this means current class object i.e Shop
    }

    search():Shop{
        console.log('Search the shop');
        return this;
    }

     addToCart():Shop{
        console.log('Add to cart');
        return this;
    }

    payment():Shop{
        console.log('Do the payment');
        return this;
    }

    logout():Shop{
        console.log('logout');
        return this;
    }

    static builder() : Shop{
        return new Shop(); //this method will create an object for the class
    }

    build():void{
        console.log('email is sent..shopping is done');
    }
}

Shop.builder()
    .login()
    .search()
    .addToCart()
    .payment()
    .logout()
    .build();

Shop.builder()
    .login()
    .search()
    .logout()
    .build();

//Builder pattern will use this keyword and create current class object

//When you write return this;, you are literally returning the same object back to the caller.

//If we dont write this 
// login(): void {
//     console.log("login to app");
// }

//If we try chaining
// Shop.builder().login().search();

// login() returns nothing (void),

// so .search() cannot be called → ❌ Error: Property 'search' does not exist on type 'void'.

//Without return this

// You’d have to write code like this:

// let shop = Shop.builder();
// shop.login();
// shop.search();
// shop.addToCart();
// shop.payment();
// shop.logout();
// shop.build();

// With return this

// You can instead do fluent chaining:

// Shop.builder()
//     .login()
//     .search()
//     .addToCart()
//     .payment()
//     .logout()
//     .build();