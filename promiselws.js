const paymentSuccess = false;
const marks = 0;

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
            console.log('Consgrats!... You got CERTIFICATE');
            resolve();
        },1000);
    })
    return promise;
}

enroll()
.then(progress)
.then(getCertificate)
.catch((err)=>{
    console.log(err);
})