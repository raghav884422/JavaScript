 p = new Promise((resolve, reject)=> {
    setTimeout(() => {
        let app = "Bms";
        if(app==="Bms"){
            resolve();
        }else{
            reject(new error("Bms app not found"));
        }
    }, 2000);
 });
p.then((app)=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Search movie in bms app")
        },4000)
    })
});
p.then((app)=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Ticket booked");
        },4000)
    })
})
p.catch((error)=>{
    setTimeout(()=>{
        console.log("errors");

    },2000)
})
p.finally(()=>{
    console.log("close phone");

},2000);
