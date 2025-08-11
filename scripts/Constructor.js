let student1={
    name: "John",
    age: 20,  
    course: "Computer Science",

};
    let student2={
    name: "Jane",
    age: 22,    
    course: "Mathematics",
    };
    // function Student(name, age, course) {
    //     this.name = name;
    //     this.age = age;
    //     this.course = course;
    //     this.printName=function(){
    //         console.log("Name : ",this.name);
    //     }
//     // }
//     let student3=new Student("Alice", 21, "Physics");
// console.log(student1);
// console.log(student2);
// console.log(student3);

// student3.printName();
// Student.prototype.printdetails=function() {
//     console.log(`Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`);
// }
// student3.printdetails();

class Student{
    constructor(name,age,course){
        this.name = name;
        this.age = age;
        this.course = course;   
        this.printdetails = function() {
            console.log(`Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`);
        }
    }
}
let student4=new Student("Bob", 23, null);

console.log(student4);
Student.prototype.printdetails=function() {
    console.log(`Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`);
}
console.log(student4.printdetails());