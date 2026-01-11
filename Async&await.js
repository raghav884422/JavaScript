async function bookMyshow() {
    console.log("open phone");
    await new Promise((resolve)=> setTimeout(resolve,2000));
    console.log("Open book my show in - 2sec");
     
    await new Promise((resolve)=> setTimeout(resolve,3000));
    console.log("Search for a movie - 3sec");

    await new Promise((resolve)=> setTimeout(resolve,4000));
    console.log("Ticket booked - 4sec");
    console.log("phone close");
};
bookMyshow();