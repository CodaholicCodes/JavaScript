// let company={name: "Tech Corp", location: "New York", employees: 1000};
// function print(company){
// let {name,location,employees}=company;
// console.log(`Company Name: ${name}`,`Location: ${location}`,`Employees: ${employees}`);
// }
// print(company);
// let even=[2,4,6,8,10];
// console.log('even',even);
// let newEven=[0,...even,12];
// newEven.push(12);
// console.log('newEven',newEven);
// let {name,...rest}=company;
// console.log(name);
// console.log(location);
// let [first,second,...bachGya]=even;
// console.log(first);
// console.log(second);        
// console.log(bachGya);
function hello(name){
    console.log(`Hello,${name}`);
}
// hello("kundan");
// let student=prompt("Enter your name ");
// hello(student);
function processUserInput(process){
    let name=prompt('Enter your name');
 process(name);
}

setTimeout(processUserInput, 5000);
const add=function(a,b){
return a+b;
};
console.log(add(8,9));  