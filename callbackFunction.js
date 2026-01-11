// setTimeout(()=>{
//     console.log("Open Bms");
// },2000);
// setTimeout(()=>{
//     console.log("Search of movie");
// },4000);

// setTimeout(()=>{
//     console.log("Ticket booked");
// },2000);

setTimeout(()=>{
    console.log("Open Bms");
    
     setTimeout(()=>{
      console.log("Search of movie");
      
       setTimeout(()=>{
          console.log("Ticket booked");
        },3000);
    },4000);

},2000);