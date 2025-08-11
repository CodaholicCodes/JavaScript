// function Person(name){
//    this.name=name;   //refers to the newly created instance

// }
function handleClick(){
   console.log(this.id);
   this.style.backgroundColor="green";
   this.style.color="white";
}
let clickRef=document.getElementById("heading");
clickRef.addEventListener("click",handleClick); 