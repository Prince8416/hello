// looping throught arrays
//using forEach() method
/*let numbers=[1,2,3,4,5];
numbers.forEach(function(num)){
    console.log(num)
}*/

//2.using map()
let numbers=[1,2,3,4,5];
let doubleNumbers=numbers.map(function(num){
    return num*2;
});
console.log(doubleNumbers);

