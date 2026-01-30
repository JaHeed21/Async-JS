const promise1 = new Promise((res, rej)=>{
    if (true) {
        res("Promise 1 resolved");
    } else {
        rej("Promise 1 rejected");
    }
});

const dialPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Not Dialing...");
    }, 3000);
});

const promise2 = () => new Promise ((res,rej)=>{
    setTimeout(()=>{
        res("Promise 2 resolved");
    },2000)
})

const promise = Promise.resolve("Promise resolved");

// dialPromise.then((value) => {
//     console.log(value);
// });

// promise.then((value) => {
//     console.log(value);
// });

// dialPromise.then((value) => {
//     console.log(value);
// });
// promise2().then((value) => {
//     console.log(value);
// });
// promise1.then((value) => {
//     console.log(value);
// });


promise2().then((value) => {
    console.log(value);
    return dialPromise;
}).then((value) => {
    console.log(value);
    return promise1;
}).then((value) => {
    console.log(value);
}).catch((value) => {
    console.log(value);
});