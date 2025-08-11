console.log("Checking promise.js file");    
function getData(callback){
console.log("Get Data from Internet");
setTimeout(() => {
    console.log("Data recieved from internet");
    callback("Kg Coding");
},8000);
console.log("Data is being processed");
}
function setDataToDB(callback){
    console.log("Sending Data to Database");
    setTimeout(() => {
        callback('12345');
    },2000);

}
function sendResponse(callback){
    console.log("Sending Response to User");
    setTimeout(() => {
        callback();
    },5000);

}

getData((data)=>{
    console.log(`Data is fetched:${data}`);
    setDataToDB((id)=>{
        console.log(`Data is set to DB with id ${id}`);
    });
    sendResponse(()=>{
        console.log("Response sent to user");
    });
});
