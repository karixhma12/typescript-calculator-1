const a:number = Number(process.argv[2]!);
const b:number = Number(process.argv[3]!);
const operation:string = process.argv[4]!;

function calculate(operation:string,a:number,b:number):number{
    switch(operation){
        case "add":
            return a+b;
        
        case "subtract":
            return a-b;
        
        case "multiply":
            return a*b;
        
        case "divide":
            return a/b;  
            
        default:
            return 0;    
    }
}

console.log(calculate(operation,a,b));