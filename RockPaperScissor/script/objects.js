console.log("Objects");
let object={
    company:'Nike',
    itemName:'Running Shoes',
    price:2500,
    avgRating:4.5,
    noOfRatings:30,
};
console.log(object);
console.log(object.price);
console.log(object.itemName);
console.log(typeof object);
delete object.avgRating;
console.log('after delete ',object);
let str='Kundan Singh';
let len=str.length;
const fruits=["Apple","Banana","Grapes"];
for(let i=0;i<3;i++)
    console.log(i,fruits[i]);
console.log(typeof fruits);
fruits[0]="Grapes";
console.log(fruits[0]);
let count=(str)=> {
    let vowels=0;
    let consonants=0;
 
}