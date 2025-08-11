let primeNumbers = [2, 3, 5, 7, 11];
console.log(primeNumbers[0]); // Output: 2
console.log(primeNumbers[1]); // Output: 3
console.log(primeNumbers[2]); // Output: 5
for(let i=0;i<primeNumbers.length;i++){
    console.log(primeNumbers[i]);
}
console.log(Array.isArray(primeNumbers)); // Output: true
console.log("Different Methods of Array");
primeNumbers.push(3);
console.log(primeNumbers); // Output: [2, 3, 5, 7, 11, 3]
console.log(primeNumbers.pop()); // Output: 3
primeNumbers.shift(1);
console.log(primeNumbers); // Output: [3, 5, 7, 11]
primeNumbers.unshift(1);
console.log(primeNumbers); // Output: [1, 3, 5, 7, 11]
const numbers=[1,2,3,4,5];
const greaterThanThree=numbers.find((number)=> number>5);
console.log(greaterThanThree); // Output: undefined
numbers.forEach(function(num,i){
    if(i==2)
        return;    
    console.log(num,i);
});
let newarr=numbers.map(function(num){
    return num*num;
});
console.log("New Array: ",newarr); // Output: New Array:  [1, 4, 9, 16, 25]
let filteredArr=newarr.filter(function(num){
  return num%2!==0; // Output: 4, 16
});
console.log("Filtered Array: ",filteredArr);