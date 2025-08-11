let obj={a: 1, b:2,};
console.log(obj);
let copy=obj;
copy.a=2;
console.log(copy);
const objCopy=JSON.parse(JSON.stringify(obj));
objCopy.a=3;
console.log(objCopy);  