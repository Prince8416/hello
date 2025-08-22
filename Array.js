//Arrays in javascript are a type of data structure that allow you to store multiple  values in a single varriable
//create array :
//using array literal
//let color =["red","green","blue"];
//using array constructor
//let numbers=new Array(1,2,3,4,5);

//Accessing Array elements
//let colors=["red","blue","green"];
//colors.forEach(function(num){
//    console.log(num);
//})


//Array propert methods
//1. length

//let colors=["red,","green","blue"]
//console.log(colors.length);

//2. push(): adds one or more elements to the end of array
/*let colors =["red","blue","yellow"];
colors.push("violet");
console.log(colors)*/

//pop(): remove tha last element from the array
/*let colors =["red","blue","yellow"];
colors.pop();
console.log(colors);*/


//4.shift():remove first element from the array;
/*let colors =["red","blue","yellow"];
colors.shift();
console.log(colors);*/

//5 unshift: add the first element in the array
/*let colors =["red","blue","yellow"];
colors.unshift("violet");
console.log(colors)*/

//6: indexOf()

//let colors =["red","blue","yellow"];

//console.log(colors.indexOf("blue"));

//let colors =["red","blue","yellow"];
//let num=[1,2,3];

//

//

//console.log(colors.concat(num));




//join
//let colors =["red","blue","yellow"];

//console.log(colors.join("-"));


//splice
/*let colors =["red","blue","yellow"];
colors.splice(1,0,"mango");
console.log(colors)
*/
//filters
/*let num=[1,2,3,4,5];
let evennum=num.filter(function(num){
    return num%2===0;

});
console.log(evennum);*/

//pow

//let a=2;
//let result=Math.pow(a,2);
//console.log(result);

//let a=[2,3,4,5,8,9];
//let result=Math.max(...a);         //... spread opreator ye sabse bade number ko print krta hai
//let result =Math.max.apply(null,a)
//console.log(result);

//random
//let a=[2,3,4,5,8,9];
//let result =Math.random().tofix(2);
//console.log(result);