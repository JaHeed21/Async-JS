const paymentSuccess = true;
const marks = 70;

const enroll = function (){
    console.log("Course Enrollment is in progress...");

    const promise  = new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(paymentSuccess){
                resolve();
            }
            else{
                reject('Payment failed');
            }
        
        },2000)
    })
    return promise;
}

const progress = function (){

    console.log('Course on Progress....');

    const promise  = new Promise((resolve, reject)=>{
    setTimeout(()=>{
            if(marks >= 80){
                resolve();
            }
            else 
            {
                reject('You could not get enough mark to get certificate...')
            }
        })
    }, 3000)
    return promise;
}

const getCertificate = function (){
    console.log("Preparing Certificate....");

    const promise = new Promise((resolve)=>{
        setTimeout(()=>{
            resolve('Consgrats!... You got CERTIFICATE');
        },1000);
    })
    return promise;
}

async function course(){
    try{
        await enroll();
        await progress();
        const message = await getCertificate();
        console.log(message);
    }
    catch(err){
        console.log(err);
    }   
}

course();

// enroll()
// .then(progress)
// .then(getCertificate)
// .then((value)=>{
//     console.log(value);
// })
// .catch((err)=>{
//     console.log(err);
// });



 