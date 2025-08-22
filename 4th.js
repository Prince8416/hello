/*example1:
function isEven(num){
    return num%2===0;

}
console.log(isEven(11));*/


//example2: function to convert celsius to fahrenteht

/*function ctof(celsius){
    return (celsius*9/5)+32;
}
console.log(ctof(30));*/

//example 3:

/*function number(sqare){
    return (sqare**2);
}
console.log(number(5));*/

//example reverse function
//function reversestring(str){
  //  return str.split("").reverse().join();
//} 
//console.log(reversestring("hello"));

function isPalindrome(str){
    return str===str.split("").reverse().join();
}
console.log(isPalindrome("madam")) ;