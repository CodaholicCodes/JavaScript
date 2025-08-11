// let handleClick = ()=>{
//     alert("Button Clicked!");
// };
// let consoleclick=()=>{
//     console.log("Button Clicked");
// };
let button=document.getElementById("my-button");

// // button.onclick=consoleclick;

// // button.onclick=handleClick;
// button.addEventListener("click",handleClick);
// button.addEventListener("click",consoleclick);
function clickHandler(event){
console.log('event');
}
button.addEventListener("click",clickHandler);