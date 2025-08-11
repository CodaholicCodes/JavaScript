
let score={
    computerWon:0,
    userWon:0,
    tie:0,
    updateScore:function(){ 
         this.saveScore();
    document.querySelector('#score').innerHTML=`Score : Computer Won ${score.computerWon}
    User Won : ${score.userWon}  Tie :${score.tie}
    `;
  },
    saveScore:function(){
        let scoreStr=JSON.stringify(score);
        localStorage.setItem('score',scoreStr);
        console.log(`Score saved to localStorage : ${scoreStr}`);
    }
    
};
function resetScore(){
    console.log('Resetting Score');
    score.computerWon=0;
    score.userWon=0;
    score.tie=0;
    score.updateScore();
}
function initialize(){
let scoreStr=localStorage.getItem('score');
if(scoreStr){
    console.log('Score found in localStorage');
    let scoreObj=JSON.parse(scoreStr);
    score.computerWon=scoreObj.computerWon;
    score.userWon=scoreObj.userWon;
    score.tie=scoreObj.tie;
    score.updateScore();
}
}
    function getchoice(){
       let computerChoice=Math.round(Math.random()*3+1);
       return computerChoice;
    }
    function computeChoice(){
        let computerChoice=getchoice();
 let computerText='';
        if(computerChoice===1)
        computerText='👊 Rock';
    else if(computerChoice===2)
    computerText='👋 Paper';
else
computerText='✂️ Scissor';
return computerText;
    }
    function computeResult(computerChoice,userChoice){
        let result;
        if(computerChoice===userChoice){
            result='Tie';
          score.tie++;
        }
        else if((computerChoice==='👋 Paper' && userChoice==='👊 Rock') || (computerChoice==='👊 Rock' && userChoice==='✂️Scissor')|| (computerChoice==='✂️ Scissor' && userChoice==='👋 Paper')){
            result='Lose';
         score.userWon++;
        }
        else {
            result='Win';
           score.computerWon++;
        }
        score.updateScore();
      
    return result;
    }
function rockClicked(){
let computerChoice=computeChoice();
let result=computeResult(computerChoice,'👊 Rock');
  print(computerChoice,result,'👊 Rock');
}
function paperClicked(){
let computerChoice=computeChoice();
let result=computeResult(computerChoice,'👋 Paper');
 print(computerChoice,result,'👋 Paper');
}
function scissorClicked(){
let computerChoice=computeChoice();
let result=computeResult(computerChoice,'✂️ Scissor');
 print(computerChoice,result,'✂️ Scissor');
}

function print(computerText,result,chose){

 document.querySelector('.clicked').innerText=`You clicked ${chose}
  Computer chose ${computerText} `;
 document.querySelector('#res').innerText=`Result-🏆${result} `;
}
initialize();
