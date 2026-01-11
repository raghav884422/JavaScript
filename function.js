        
function add(...args){
    let sum =0;
    for(let num of args){
        sum+=num;
    }
    console.log(sum);
}
        add();  //0 parameter - NaN
        add(10,20);    //2 parameter - NaN
         add(10,20,30);  //3 parameter - NaN
        //  these all are collected by garbage collector
         add(10,20,30,40);      //4 parameter - NaN