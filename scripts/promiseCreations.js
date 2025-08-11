function getDataFromInternet(){
    let promise=new Promise((resolve ,reject)=>{
   console.log("Fetching data from the internet...");
      for(let i=0;i<1000;i++)//console.log(i);
      resolve('KG Coding');
  //  reject('Internet Timeout');
    });
    return promise;
}
getDataFromInternet().then((data)=>{
console.log("Data received: " + data);
}).catch((error)=>{
    console.log("Error: " + error);
}).finally(()=>{
    console.log("Promise completed.");
});
