//loops: loops in javascript are used to execute a block of code repeatdly
//for a specified of number of times
// there are several loopa type

//1: for loop:

//for(let i=0;i<=5;i++){
  //  console.log(i);
//}

//2. while loop:

/*let i=0;
while(i<=5){
    console.log(i);
    i++;
}*/

//3. do while
/*let i=0;
do{
    console.log(i);
    i++;

} while(i<0);*/



// for in loop

/*let person={name:"john",age:30};
for(let key in person){
    console.log(key+":"+person[key]);
}*/


//for of loop
/*let colors=["red","green",'blue'];
for(let color of colors ){
    console.log(color);
}*/

// BREAK AND COntiue statement

// break: used to exit a loop prematurely
/*for(let i=0;i<5;i++){
    if(i===3){
        break;
    }
    console.log(i);
} */

    //continue : used to skip the current iteration and move on the next
for(let i=0;i<5;i++){
    if(i===3){
        continue;
    }
    console.log(i);
}