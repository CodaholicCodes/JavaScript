let myDate=new Date();
console.log(myDate);
console.log(myDate.getTime());
console.log(myDate.getMonth());
let student={name:"John",age:21,course:"JavaScript",
    address:{
        city:"New York",
        state:"NY"
    },
    subjects:["Math","English","Science"],
    feespaid:true,
};
let student2={name:"Ranjan",age:24,course:"JavaScript",
    address:{
        city:"Australia",
        state:"Bijing",
    },
    subjects:["Math","English","Science"],
    feespaid:true,
};
function jsonEqual(student,student1){
const keys1=Object.keys(student);
const keys2=Object.keys(student2);
if(keys1.length!==keys2.length) {
    console.log("Objects are not equal");
}

}
jsonEqual(student,student2);
console.log(JSON.stringify(student));
console.log(JSON.stringify(student2));
