// function is block of code which perfom special task:

//type of function:
//1 user defined function
//2 predefine function

//example:
/*function greet(name){
    console.log(`hello,${name}`);     //function create
}

//call function
greet("jay");
greet("jay");*/

// in this eaxample
// 1 function is the keyword used to declare a function 
// 2 greet is the function name
// name is the parameter that the function

/*function sum (a,b){


    
    console.log(a+b);

}
function multi(a,b){
    console.log(a*b);
}

sum(12,23);
multi(8,9);*/

//Arrow function
// benifits: readablity , concisencss, less boilerplate
// where: oneline function
// 1 short .one line function 
//2 callack : map(), filter(),reduce()
//3 event handlers
//example
/*let sayhello=()=>console.log("hello");
sayhello();
//example2
let add=(a,b)=>a+b;
console.log(add(5,6));*/

//example:3
let calculated=(width,height)=>{
    let area=width*height;
    console.log(area);
}
calculated(8,10);