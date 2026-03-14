function faultycalc(a,b,c,op){
    if(a){
        if(op=='+'){
            console.log(b-c);
        }
        else if(op=='*'){
            console.log(b+c);
        }
        else if(op=='-'){
            console.log(b/c);
        }
        else if(op=='/'){
            console.log(b*c);
        }
    }
    else{
        if(op=='+'){
            console.log(b+c);
        }
        else if(op=='*'){
            console.log(b*c);
        }
        else if(op=='-'){
            console.log(b-c);
        }
        else if(op=='/'){
            console.log(b/c);
        }
    }
}

let a = Math.random() < 0.1;

let b=Number(prompt("Enter Number 1: "));
let c=Number(prompt("Enter Number 1: "));

let op = prompt("Enetr Operator: ");
faultycalc(a,b,c,op);