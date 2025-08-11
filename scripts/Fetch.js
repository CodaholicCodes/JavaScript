console.log("Fetching data...");
fetch("https://jsonplaceholder.typicode.com/users")
.then(response=>{
    if(!response.ok){
        throw new Error("Network response was not ok: " + response.statusText);
    }
    return response.json();
})
.then(json=>console.log(json));