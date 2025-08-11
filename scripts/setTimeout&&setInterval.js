(()=>{
    let counter=0;
    let increment=()=>console.log(++counter);
console.log("Start");
increment();
setTimeout(increment,5000);


console.log("end");

})();