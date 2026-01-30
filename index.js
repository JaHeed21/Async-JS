//Understanding Fetch Function
function randomUser (){
    fetch (`https://randomuser.me/api/`).
    then(function (raw){
        return raw.json();
    }).then(function (data){
        console.log(data);
    });
}

randomUser();