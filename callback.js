// const paymentSuccess = true;
// const marks = 8;

// // Step 1: Enrollment
// function enroll(callback){
//     console.log("Course Enrollment is in progress...");

//     setTimeout(function(){
//         if(paymentSuccess){
//             callback();
//         } else {
//             console.log("❌ Payment Failed!");
//         }
//     }, 3000);
// }

// // Step 2: Course Progress
// function progress(callback){
//     console.log("Course is in progress...");

//     setTimeout(function(){
//         if(marks >= 8){
//             callback(marks, notifyUser); // passing marks + function
//         } else {
//             console.log("❌ You are not eligible for the Certificate!");
//         }
//     }, 3000);
// }

// // Step 3: Certificate
// function getCertificate(marks, callback){
//     console.log("Preparing your certificate...");

//     setTimeout(function(){
//         console.log(`🎉 Congrats! You got the Certificate with ${marks} marks`);
//         callback(); // calling next function
//     }, 1000);
// }

// // Step 4: Final callback
// function notifyUser(){
//     console.log("📩 User has been notified via email.");
// }

// // --------------------
// // Calling the flow
// // --------------------

// // Way 1: Arrow function
// enroll(() => progress(getCertificate));

// // Way 2: Normal function
// /*
// enroll(function(){
//     progress(getCertificate);
// });
// */







const paymentSuccess = true;
const marks = 9;

function enroll (callback){
    console.log("Course Enrollment is in progress...");
    setTimeout(function(){
        if(paymentSuccess){
        callback();
    }
    else{
        console.log("Payment Failed!")
    }
    },3000);
}

function progress(callback){
    console.log("Course is in progress...");

    setTimeout(function(){
        if(marks >=8){
            callback();
        }
        else{
            console.log("You are not eligible for the Certificate you dont have enough mark!")
        }

    },3000);
}


function getCertificate(){
    console.log("Preparing your certificate!");
    setTimeout(function(){
        console.log("Congrats! You got the Certificate..");
    },1000);
}


// enroll((getCertificate)=>progress(getCertificate));
enroll(function(){
    progress(getCertificate);
})