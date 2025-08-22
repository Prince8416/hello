function callback(){
    console.log("callback function executed")
}

function mainfuntion(callback){
    console.log("callback")
    let a=8;
    let b=9;
    let c=a+b;
    console.log(c);
    callback();
}
mainfuntion(callback);