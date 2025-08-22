// creating an object :  
let person={
    name:"prince",
    age:30,
    occupation:"Developer"
}
//Accesing the properties
//console.log(person.name);
//console.log(person["age"]);

//Adding properties
person.location='india'
console.log(person.location);

//updating properties

person.age=31;
console.log(person);

//remove properties
delete person.occupation;
console.log(person);

//object methods:
//1. object.keys(): returns  an array of property values
//2 object.value(): returns a array of property values
// object.entries(): returns an aarray of key-value pairs
console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));