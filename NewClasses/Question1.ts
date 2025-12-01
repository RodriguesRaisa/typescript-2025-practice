class Formatter{
    format(n:number):string;
    format(n:string):string;
    format(n:string[]):string;

    format(n:any):string{

        if(typeof n === 'number')
        {
            return `$${n.toFixed(2)}`;
        }
        else if(typeof n === 'string')
        {
            return n.toUpperCase();
        }
        else if(Array.isArray(n))
        {
            return n.join(',');
        }
        else{
            throw new Error('Invalid argument');
        }

    }
}
let f = new Formatter();
console.log(f.format(5));
console.log(f.format('test'));
console.log(f.format(['Hello','World','Javascript']));