function fetchData(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({name:"prince",age:21})
        },3000)
    })
}
async function getdata(params) {
    console.log("fetching data ...");
    let result =await fetchData();
    console.log("data",result);
    
}
getdata();