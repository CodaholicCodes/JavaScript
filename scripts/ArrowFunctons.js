// function add1(first,second)
// { return first+second;}
// console.log(add1(5,6));
// const add2=(first,second)=>{
//     return first+second;
// }
// //Arrow function
// console.log(add2(7,8));
// const square=num=>num*num;
// console.log(square(9)); 
// const numbers=[1,2,3,4,5];
// const squares=numbers.map(function(num){
//     return num*num;
// });
// let squares1=numbers.map(num=>num*num);
// console.log(squares);
// const createDoubled=()=>{
//     return  num=>num*2;
    
// }
// const double=createDoubled();
// console.log(createDoubled()(4));

let createCounter=()=>{
    let count=0;
    return ()=>++count;
}
const counter=createCounter();
console.log(counter()); // 0
console.log(counter()); // 1
console.log(counter()); // 2