class LoggerClass {

    private static logger : LoggerClass;
    private logs:string[] = [];

    private constructor(){

    }

    public static getLoggerInstance():LoggerClass{

        if(LoggerClass.logger == null){
            this.logger = new LoggerClass();
        }
        return this.logger;
    }

    public getloggerInfo(message:string):void{
       let msg1 = `Info: ${message}`;
       this.logs.push(msg1);
    }

    public getloggerError(message:string):void{
        let msg2 = `Error: ${message}`;
        this.logs.push(msg2);
    }

    public getLogs():string[]{
        return this.logs;
    }
}

let logger1 = LoggerClass.getLoggerInstance();
logger1.getloggerInfo('Application started');
logger1.getloggerError('Something went wrong');
console.log(logger1.getLogs());
