let jsonData = {
    "name": "Kundan singh",
    "age": 19,
    "skills": ["JavaScript","Html","CSS",'java'],
};
let jsonString=JSON.stringify(jsonData)
console.log(jsonString); // Output: {"name":"Kundan singh","age":19,"skills":["JavaScript","Html","CSS","java"]}
console.log(typeof jsonString); // Output: string
let obj=JSON.parse(jsonString);
console.log(obj); // Output: { name: 'Kundan singh', age: 19, skills: [ 'JavaScript', 'Html', 'CSS', 'java' ] }  

localStorage.setItem('user', jsonString);
let storedData = localStorage.getItem('user');
console.log(storedData); // Output: {"name":"Kundan singh","age":19,"skills":["JavaScript","Html","CSS","java"]}