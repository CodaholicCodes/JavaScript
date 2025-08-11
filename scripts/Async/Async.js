function hello(){
    return 'Hello World';
}
let str=hello();
console.log(str);
console.log(typeof str);
async function helloAsync(){
    return 'Hello World Async';
}
let str2=helloAsync();
console.log(str2);
console.log(typeof str2);
str2.then((data)=>console.log(data));
function Namaste(){
    return new Promise((resolve, reject)=>{
    resolve("Namaste World");
    });

}
let str3=Namaste();
console.log(str3);