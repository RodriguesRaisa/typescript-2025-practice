export class Customer {

    private constructor() {

    };

    public static builder():Customer{
        return new Customer;

    }

    public login():Customer
    {
        console.log('customer logging in');
        return this;
    }


    public search():Customer
    {
        console.log('customer searching');
        return this;
    }

    
    public logout():Customer
    {
        console.log('customer logout');
        return this;
    }
}

Customer.builder()
        .login()
        .search()
        .logout();