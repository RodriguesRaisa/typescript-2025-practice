let num = 9/0;
console.log(num); //Infinity

function m1(){
    console.log('m1 method');
    m2();
}

function m2(){
    console.log('m2 method');
    m3();
}

function m3(){
    console.log('m3 method');
    //To throw any error use throw keyword and create object of error class

    try{
        throw new Error('===some error=====');
    }
    catch(error)
    {
        console.log('some error');
        console.log(error);
    }
    finally{
        console.log('close connection');
    }
    
}

//caller method
m1();
console.log('Byeee'); //Will not print bye because at line 18 it will be terminated