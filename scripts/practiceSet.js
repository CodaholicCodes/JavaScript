let click={
    clickCount: 0,
    showCount:function(){
        document.querySelector('#but').innerHTML=click.clickCount;
    },
   updateCount: function() {
    localStorage.setItem('clickCount', JSON.stringify(this));
},
};
function intialize(){
    let jsonStr=localStorage.getItem('clickCount');
    console.log("Item got: ");
    if(jsonStr){
    let jsonObj=JSON.parse(jsonStr);
    click.clickCount=jsonObj.clickCount;
    click.showCount();
}
}
function buttonClick() { 
 
click.clickCount++;
click.showCount();
console.log(`Score updated: ${click.clickCount}`);
click.updateCount();
}

    intialize(); 
