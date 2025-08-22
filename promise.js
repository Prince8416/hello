let fetchData=new Promise((resolve,reject)=>{
    let sucess=true;
    setTimeout(()=>{
        if(sucess){
            resolve({name:"prince",age:24});
        }
        else{
            reject("error:failed to feth data");
        }
    },2000);
});

//using .then() and catch()
fetchData.then((result)=>{
    console.log("data",result)
})
.catch((error)=>{
    console.log(error);
})