//Understanding Fetch Function
async function randomUser (){
    let apiURL = await fetch (`https://randomuser.me/api/`)
    let rawdata =await apiURL.json();
    console.log(rawdata.results[0]);
}randomUser();