function fetchData(callback){
    console.log("fetching data...");
    setTimeout(()=>{
        let data={name:"prince",age:21};
        callback(data);
    },3000);
}
function displaydata(result){
    console.log("hey");
    console.log("data receivied")
}
fetchData(displaydata);