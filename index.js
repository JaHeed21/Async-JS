//Understanding Fetch Function
async function randomUser (){
    let apiURL = await fetch (`https://randomuser.me/api/`);
    let rawdata =await apiURL.json();
    let name  = rawdata.results[0].name;
    console.log(rawdata);
    console.log(`Gender: ${rawdata.results[0].gender}`);
    console.log(`Name: ${name.title} ${name.first} ${name.last}`);
}

randomUser();